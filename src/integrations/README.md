# Backend SDK integration / 后端 SDK 接入说明

This site is a **static design study**: the deployed runtime has no server, no
form backend, and no storage. This folder is the single seam where a **real
backend SDK** will be plugged in later — without touching any section component.
本站是**静态设计研究**：部署运行时无服务端、无表单后端、无存储。本目录是后续接入**真实后端 SDK** 的唯一接缝——无需改动任何区块组件。

## Files / 文件

- `sdk.js` + `sdk.d.ts` — framework-agnostic runtime registry + the `BackendSdk`
  contract. Resolves an SDK lazily on every `getSdk()` call.
  与框架无关的运行时注册表 + `BackendSdk` 契约，每次 `getSdk()` 惰性解析。
- `SdkProvider.tsx` — React context, `useSdk()` and `useTrack()` hooks. Server
  render and first hydration paint both report `ready: false` so there is **no
  hydration mismatch**; readiness is probed only after mount.
  React 上下文与 `useSdk()` / `useTrack()` 钩子。服务端渲染与首次水合均报
  `ready: false`，**不会水合错位**；仅在挂载后探测就绪。
- `business.json → sdk` — the configuration switch the backend team owns.
  由后端团队拥有的配置开关。

## The contract / 契约

An implementation must satisfy `BackendSdk` (see `sdk.d.ts`). Only
`submitLead` is required; `ready`, `track`, `getContent` are optional and the UI
feature-detects them. A real backend **must** set `isBackend: true` — the neutral
default object deliberately does not, so the study can never fake a response.
实现需满足 `BackendSdk`（见 `sdk.d.ts`）。仅 `submitLead` 必需；`ready`、`track`、
`getContent` 可选，UI 会先做特性探测。真实后端**必须**设置 `isBackend: true`——中性默认
对象刻意不设，因此研究态永不伪造响应。

## How to wire it up (pick one) / 三种接入方式（任选其一）

**1. Bundled module (recommended, typed) / 打包模块（推荐，带类型）**

```ts
import { configureSdk } from "./integrations/sdk.js";
import { createBackendSdk } from "@your-org/backend-sdk"; // your npm package

configureSdk(
  createBackendSdk({ apiBase: import.meta.env.VITE_API_BASE /* ... */ }),
);
// then set business.json -> sdk.enabled = true
```

**2. Runtime global injection (no rebuild) / 运行时全局注入（无需重建）**

Load the backend bundle **before** the app module and attach it to the global:

```html
<script src="https://cdn.example.com/overrand-sdk.js"></script>
<script>
  window.__OVERRAND_SDK__ = window.OverrandSdk; // must match sdk.globalKey
</script>
```

`getSdk()` resolves it lazily. Keep `business.sdk.globalKey` consistent with the
key you set. `getSdk()` 会惰性解析。请与 `business.sdk.globalKey` 保持一致。

**3. Programmatic at runtime / 运行时编程注入**

```ts
import { configureSdk } from "./integrations/sdk.js";
configureSdk(mySdkInstance); // configureSdk(null) to reset
```

## Enabling / 启用

The master switch is `business.json → sdk.enabled` (currently **false**). While
it is `false` the Contact form is an honest prototype: submissions are prevented
and the UI states nothing is sent, stored, or promised. Flip it to `true` once a
backend SDK is attached, and the same form calls `submitLead`.
总开关是 `business.json → sdk.enabled`（当前为 **false**）。为 `false` 时，联系表单是诚实
的原型：提交被阻止，UI 明确“未发送、不留存、不承诺”。接入后端 SDK 后置为 `true`，同一表单即
会调用 `submitLead`。

## Reference implementation (copy, adapt, do not import as-is)
参考实现（复制后改造，勿直接导入）

```ts
import type { BackendSdk, ContactLead, LeadResult } from "./sdk.js";

export function createBackendSdk({ apiBase }: { apiBase: string }): BackendSdk {
  return {
    isBackend: true,
    mode: "rest",
    ready: () => Boolean(apiBase),
    async submitLead(lead: ContactLead): Promise<LeadResult> {
      const res = await fetch(`${apiBase}/leads`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(lead),
      });
      return res.ok ? { ok: true } : { ok: false, code: String(res.status) };
    },
    track(event, props) {
      navigator.sendBeacon?.(`${apiBase}/events`, JSON.stringify({ event, props }));
    },
  };
}
```

## Guardrails / 护栏

- No credentials, personal data, or session tokens are introduced by the seam.
  接缝不引入任何凭据、个人数据或会话令牌。
- `submitLead` input (`email`) must be re-validated **server-side**; the client
  value is untrusted. `submitLead` 入参（`email`）必须由服务端重新校验；客户端值不可信。
- All SDK capabilities are optional at the call site; the static build must keep
  working with no SDK present. 所有 SDK 能力在调用处均为可选；无 SDK 时静态构建必须照常工作。
- `template.json.requiredRuntimeCapabilities` must stay `[]` (verified by tests):
  this is a client-side seam, not a declared backend requirement.
  `template.json.requiredRuntimeCapabilities` 必须保持 `[]`（测试校验）：这是客户端接缝，
  而非声明的后端运行时依赖。
