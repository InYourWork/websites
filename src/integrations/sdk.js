/* Backend SDK seam — runtime registry.
   后端 SDK 接入接缝——运行时注册表。

   This module is plain ESM JavaScript (like `src/content/routes.js`) so it can
   be imported by the static SSG build, by client hydration, and by dependency
   free Node tests through the adjacent `sdk.d.ts` types.

   本模块是纯 ESM JavaScript（与 `src/content/routes.js` 同模式），可被静态
   SSG 构建、客户端水合，以及通过相邻的 `sdk.d.ts` 类型由无依赖 Node 测试导入。

   How to plug in the real backend SDK / 如何接入真实后端 SDK:
   1. Bundled module — `import { configureSdk } from "./sdk.js"; configureSdk(mySdk);`
   2. Runtime global — expose `window.__OVERRAND_SDK__` (or globalThis) BEFORE the
      app module runs. `getSdk()` resolves it lazily each call.
      运行时全局——在应用模块运行前把实现挂到 `window.__OVERRAND_SDK__`。
   With neither present the site runs fully offline via the neutral default: a
   design study must never fabricate a server response. 两者都没有时用中性默认，
   设计研究绝不伪造服务器响应。 */

/** Marker for "no backend wired". 未接入后端的标记。 */
export const SDK_MODE = "none";
const SDK_GLOBAL_KEY_DEFAULT = "__OVERRAND_SDK__";

/* A neutral object, not a fake SDK. It reports mode so consumers fall back to
   honest prototype behaviour and never claim a submission happened.
   中性对象，而非假 SDK。它报告自身 mode，使消费端回退到诚实的原型行为，
   绝不谎称已提交。 */
export const unavailableSdk = Object.freeze({
  mode: SDK_MODE,
  ready: () => false,
  isBackend: false,
});

/* Global key the backend bundle may set without rebuilding the site.
   后端可在不重新构建站点的前提下挂载实现的全局键名。 */
let globalKey = SDK_GLOBAL_KEY_DEFAULT;
export const SDK_GLOBAL_KEY = SDK_GLOBAL_KEY_DEFAULT;

let configured = null;

/* Override the runtime global key to match business.sdk.globalKey.
   覆盖运行时全局键以匹配 business.sdk.globalKey。 */
export function setSdkGlobalKey(key) {
  if (typeof key === "string" && key) globalKey = key;
  return globalKey;
}

/* Resolve the active SDK: explicit module config → runtime global → none.
   解析生效的 SDK：显式模块配置 → 运行时全局 → 无。 */
export function getSdk() {
  if (configured) return configured;
  if (typeof globalThis !== "undefined" && globalThis[globalKey])
    return globalThis[globalKey];
  return unavailableSdk;
}

/* Register an SDK implementation programmatically. Pass null to reset.
   以编程方式注册 SDK 实现；传入 null 复位。 */
export function configureSdk(sdk) {
  configured = sdk ?? null;
  return getSdk();
}

/* True only when a real backend SDK is attached (not the neutral default).
   仅在真实后端 SDK 已接入（非中性默认）时为真。 */
export async function isSdkReady(sdk = getSdk()) {
  if (
    sdk?.isBackend !== true ||
    typeof sdk.ready !== "function" ||
    typeof sdk.submitLead !== "function"
  )
    return false;
  try {
    return (await sdk.ready()) === true;
  } catch {
    return false;
  }
}

/* Analytics must never change the outcome of a business submission.
   埋点不得改变业务提交结果。 */
export async function trackSafely(sdk, event, props) {
  try {
    await sdk?.track?.(event, props);
  } catch {
    /* Optional analytics failure is non-blocking. 可选埋点失败不阻断业务。 */
  }
}
