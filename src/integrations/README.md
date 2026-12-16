# Backend SDK / 后端 SDK

The static template has no backend by default. The contact form reports offline until a real SDK is enabled; it never simulates successful submissions.
静态模板默认无后端。启用真实 SDK 前，联系表单显示离线状态，不模拟提交成功。

## Configure before mounting / 挂载前配置

Implement `BackendSdk` from `sdk.d.ts`: `isBackend: true`, `ready()` and `submitLead()` are required. `ready()` can be synchronous or asynchronous; a rejection means unavailable. Analytics is optional.
实现 `sdk.d.ts` 的 `BackendSdk`：必须提供 `isBackend: true`、`ready()` 和 `submitLead()`。就绪检查支持同步或异步，拒绝视为不可用。埋点可选。

Before mounting React, call `configureSdk(implementation)` or expose the implementation on the global key configured by `business.sdk.globalKey`. Enable `business.sdk.enabled` explicitly and rebuild. The provider probes once after mounting; late injection requires a reload. `getContent` is reserved and is not applied by the template.
React 挂载前调用 `configureSdk(implementation)`，或将实现放到 `business.sdk.globalKey` 配置的全局键。显式开启 `business.sdk.enabled` 并重新构建。Provider 挂载后只探测一次，延迟注入需重新加载。`getContent` 为预留接口，模板不会自动应用。

```ts
import { configureSdk, type BackendSdk } from "./integrations/sdk.js";

const sdk: BackendSdk = {
  isBackend: true,
  ready: () => true,
  async submitLead(lead) {
    const response = await fetch("https://your-api.example/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
    });
    return { ok: response.ok };
  },
};
configureSdk(sdk);
```

Replace the example URL with a real endpoint and implement its response contract. Validate email and authorization on the backend; never put service credentials in browser code. The endpoint must support the site's origin. Update consent text to match the actual data handling before enabling submissions.
将示例地址替换为真实接口并实现其响应合同。后端必须校验邮箱与权限，浏览器代码不得包含服务凭据。接口须支持站点来源。开启提交前，根据真实数据处理方式修改告知文案。
