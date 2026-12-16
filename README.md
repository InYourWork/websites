# Lanterns — 3D Gallery / 3D 画廊

An independent React, TypeScript, Vite and Three.js ecommerce template with a 3D gallery.
独立的 React、TypeScript、Vite 与 Three.js 电商模板，包含 3D 画廊。

## Run and verify / 启动与验证

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm format:check
pnpm test
pnpm typecheck
pnpm build
pnpm test:edits
```

Versions and scripts are defined in package.json. `dev` builds static pages and serves the output; rebuild after edits. Deploy only `dist/` with directory index.html support. No runtime SSR or SPA fallback is required.
版本与命令以 package.json 为准。`dev` 构建静态页面后提供预览，修改后重新构建。仅部署 `dist/`，托管需支持目录 index.html，无需运行时 SSR 或 SPA 回退。

## Pages and languages / 页面与语言

The gallery, print list/details, wishlist, cart/checkout preview and not-found page are declared in `src/pages/registry.json`. Complete HTML is generated at build time; React hydrates interactions and mounts WebGL on the home page only. Relative assets and links support subpath deployment.
画廊、作品列表与详情、收藏、购物袋与结算预览以及未找到页面由 `src/pages/registry.json` 声明。构建时生成完整 HTML，React 接管交互，仅首页挂载 WebGL，相对资源和链接支持子路径部署。

Dictionary filenames use full locale codes such as `en-US.json`; enabled dictionaries are loaded automatically. Configure enabled languages and the default in `src/content/config.json`. Initially English uses `/`, Chinese `/zh/`, and Korean `/ko/`. The default never gets a prefix. Language switching keeps the current page; rebuild after configuration changes. Localized titles and descriptions are generated for each page. Domain-specific canonical and sitemap configuration remains a deployment task.
字典文件名使用 `en-US.json` 等完整语言代码，自动加载启用字典。在 `src/content/config.json` 配置启用语言和默认语言。初始英文位于 `/`，中文为 `/zh/`，韩文为 `/ko/`；默认语言不带前缀。切换语言保持当前页面，配置改变后重新构建。每页生成对应语言的标题和描述；域名相关 canonical 和 sitemap 仍需部署时配置。

## Editing map / 修改入口

| Task / 任务 | Entry / 入口 |
| --- | --- |
| Translated UI and product copy / 多语言界面和商品文案 | `src/content/locales/`, `src/content/types.ts` |
| Branding / 品牌 | `src/content/business.json` |
| Languages / 语言 | `src/content/config.json` |
| Geometry, print identity/prices, option values and crop coordinates / 几何、作品身份与价格、选项值、裁切坐标 | `src/data/catalog.json`, `src/data/gallery.ts` |
| Page registration / 页面注册 | `src/pages/registry.json`, `src/pages/components.ts` |
| Gallery engine and input / 画廊引擎与输入 | `src/three/engine.ts`, `src/hooks/useGallery.ts` |
| Theme and layout / 主题与布局 | `src/styles/tokens.css`, `src/styles/global.css` |
| Assets and licenses / 素材与许可 | `public/`, `ASSET-CREDITS.json` |
| Commerce contract and provider selection / 电商合同与后端选择 | `src/commerce/` |

Each print has a stable numeric string ID corresponding to its sheet cell. Preserve IDs while replacing copy. Adding artwork requires expanding the contact sheet and its crop coordinates as well as every enabled dictionary. The supplied sheet contains nine cells; crop geometry is read from the configured rows and columns. Never change option values according to the active language; translate their labels only.
作品使用对应图集单元格的稳定数字字符串 ID，替换文案时保留 ID。新增画作需同时扩展图集、裁切坐标及各启用语言字典，现有图集含九个单元格，裁切几何读取配置中的行列。选项值不得随语言变化，仅翻译展示标签。

## Commerce boundary / 电商边界

`VITE_COMMERCE_PROVIDER` selects the provider at build time. It defaults to `local`: a frontend demonstration of paper, size, signature and frame selection, a shopping bag and checkout preview. No payment is collected and no order is created. The bag and wishlist are stored locally per site path; denied storage falls back to memory.
`VITE_COMMERCE_PROVIDER` 在构建时选择后端，默认 `local`，提供纸张、尺寸、签名、装裱选择、购物袋与结算预览。不会收款或创建订单。购物袋与收藏按站点路径保存在浏览器本地，存储被拒绝时回退内存。

The Shopify integration is incomplete and is not enabled. Selecting `shopify` fails explicitly until remote catalog, variant mapping and hosted checkout are implemented and verified together. A token alone is insufficient. Never put private or Admin API credentials in Vite variables.
Shopify 接入尚未完成，未开放使用。选择 `shopify` 会明确失败，需先共同完成并验证远程目录、变体映射和托管结算；仅配置令牌不足以启用。不得在 Vite 变量中放置私有或 Admin API 凭据。

All prices, artist identities and artwork descriptions are demonstration content. Currency conversion uses illustrative rates and is not a payment contract. Replace business claims with verified information before real commerce. Do not present preview results as successful orders.
价格、艺术家身份与作品说明均为演示内容。币种转换采用示例汇率，不作为支付计价合同。真实商业使用前替换为核实后的业务资料，不将预览结果宣称为成功订单。

## Acceptance / 验收

Tests cover option preservation, merging, provider gating, locale completeness and generated pages. `test:edits` verifies default-language changes, removal of unused dictionaries, branding, collection additions, route changes and page registration in isolated copies. Check desktop/390px navigation, WebGL, language switching, options, bag, wishlist and subpath deployment in a browser. Static checks alone do not prove rendering or interaction quality.
测试覆盖选项保留、合并、后端开关、多语言完整性及生成页面。`test:edits` 在隔离副本验证默认语言、移除未启用字典、品牌、新增集合内容、修改路径及注册页面。通过浏览器验收桌面/390px 导航、WebGL、语言切换、选项、购物袋、收藏和子路径部署；静态检查不等同于视觉或交互验收。

Code uses MIT; preserve the copyright notices in LICENSE. Asset provenance and font licenses are separate. Authoring rules live in AGENTS.md; visual guidance lives in DESIGN.md.
代码采用 MIT，保留 LICENSE 中的版权声明。素材来源和字体许可单独记录。工程规则见 AGENTS.md，视觉约定见 DESIGN.md。
