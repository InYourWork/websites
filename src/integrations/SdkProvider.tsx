import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { business } from "../content";
import {
  getSdk,
  isSdkReady,
  setSdkGlobalKey,
  type BackendSdk,
} from "./sdk.js";

/* The context is intentionally serialisable-stable: server render and the first
   client paint both report "not ready", so hydration never mismatches. Readiness
   is only probed after mount, when a backend global/module may exist.
   上下文刻意保持可序列化稳定：服务端渲染与首次水合均报“未就绪”，因此水合不会错位。
   仅在挂载后再探测就绪状态，此时后端全局/模块才可能存在。 */
interface SdkState {
  backend: BackendSdk | null;
  ready: boolean;
}

const SdkContext = createContext<SdkState>({ backend: null, ready: false });

export function SdkProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<SdkState>({
    backend: null,
    ready: false,
  });
  useEffect(() => {
    /* Master switch + key from business.json so a stray global can never make
       the static study claim a live backend. 后端就绪前该开关为 false。
       总开关与键名来自 business.json，杂散全局绝不会让静态研究误报已接入。
       The switch defaults off; flip business.sdk.enabled when the SDK ships.
       开关默认关闭，SDK 就绪后置 business.sdk.enabled 为 true。 */
    const sdkConfig = business.sdk ?? {};
    if (sdkConfig.enabled === false) return;
    if (sdkConfig.globalKey) setSdkGlobalKey(sdkConfig.globalKey);
    const sdk = getSdk();
    if (!isSdkReady(sdk)) return;
    const backend = sdk as BackendSdk;
    const apply = (value: boolean) =>
      setState((prev) =>
        prev.ready === value && prev.backend === backend
          ? prev
          : { backend, ready: value },
      );
    const probe = backend.ready();
    if (typeof probe === "boolean") apply(probe);
    else Promise.resolve(probe).then(apply).catch(() => apply(false));
  }, []);
  return <SdkContext.Provider value={state}>{children}</SdkContext.Provider>;
}

/** Read the wired backend, or null while running as a static study.
    读取已接入的后端，静态研究态下为 null。 */
export function useSdk(): SdkState {
  return useContext(SdkContext);
}

/** Fire-and-forget analytics if the backend exposes it.
    若后端提供埋点则以发射即忘方式上报。 */
export function useTrack() {
  const { backend, ready } = useSdk();
  return useMemo(
    () =>
      (event: string, props?: Record<string, unknown>) => {
        if (ready && backend?.track) backend.track(event, props);
      },
    [backend, ready],
  );
}
