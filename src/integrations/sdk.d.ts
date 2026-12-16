/* Type contract for the backend SDK seam.
   后端 SDK 接入接缝的类型契约。 */

/** "none" means no backend is wired and the site runs as a static study.
    "none" 表示未接入后端，站点以静态研究形态运行。 */
export type SdkMode = "none" | string;

/** A lead / contact payload the site can hand to a backend.
    站点可交给后端的线索 / 联系表单载荷。 */
export interface ContactLead {
  email: string;
  locale: string;
  /** Stable identifier for the capture point. 采集点的稳定标识。 */
  source: string;
  /** Free-form optional note; never trusted, always validated by the backend.
      可选自由文本；不可信，须由后端校验。 */
  note?: string;
}

/** Result returned by a backend after a submission attempt.
    后端在提交尝试后返回的结果。 */
export interface LeadResult {
  ok: boolean;
  /** Backend-defined code the UI can map to copy. 供 UI 映射文案的后端代码。 */
  code?: string;
  message?: string;
}

/**
 * The surface the backend SDK must implement to be considered "ready".
 * Only `submitLead` is required; the rest are optional capabilities the
 * components will feature-detect before use.
 * 后端 SDK 需实现的能力面才算“就绪”。仅 `submitLead` 为必需，其余为可选能力，
 * 组件使用前会先做特性探测。
 */
export interface BackendSdk {
  /** Discriminator: a real backend must set isBackend === true.
      判别位：真实后端必须设置 isBackend === true。 */
  isBackend: true;
  /** Free-form version / provider tag. 自由文本的供应方标识。 */
  mode?: SdkMode;
  /** Synchronous readiness probe; may also return a promise.
      同步就绪探测；也可返回 Promise。 */
  ready(): boolean | Promise<boolean>;
  /** Required: submit a contact lead. 必需：提交联系线索。 */
  submitLead(lead: ContactLead): Promise<LeadResult> | LeadResult;
  /** Optional analytics hook. 可选埋点。 */
  track?(event: string, props?: Record<string, unknown>): void | Promise<void>;
  /** Optional remote copy override merged over local dictionaries.
      可选：覆盖本地文案的远端内容。 */
  getContent?(locale: string): Promise<Record<string, unknown>>;
}

/** The neutral object used when nothing is wired — intentionally not a BackendSdk.
    未接入时使用的中性对象——有意不满足 BackendSdk。 */
export interface UnavailableSdk {
  isBackend?: false;
  mode: "none";
  ready(): boolean;
}

export type AnySdk = BackendSdk | UnavailableSdk;

export declare const SDK_MODE: string;
export declare const unavailableSdk: Readonly<UnavailableSdk>;
export declare const SDK_GLOBAL_KEY: "__OVERRAND_SDK__";
export declare function setSdkGlobalKey(key: string): string;
export declare function getSdk(): AnySdk;
export declare function configureSdk(sdk: BackendSdk | null): AnySdk;
export declare function isSdkReady(sdk?: AnySdk): Promise<boolean>;

declare global {
  interface Window {
    /** Where the backend bundle may attach its SDK before app modules run.
        后端包在应用模块运行前挂载 SDK 的位置。 */
    __OVERRAND_SDK__?: BackendSdk;
  }
}

export declare function trackSafely(
  sdk: BackendSdk | null,
  event: string,
  props?: Record<string, unknown>,
): Promise<void>;
