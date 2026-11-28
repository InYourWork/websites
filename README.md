# DTC Beauty Lookbook / DTC 美妆妆容手册

An independent React, TypeScript and Vite template for the fictional beauty brand LUMIÈRE. This branch is `templates/dtc-beauty-lookbook`.
面向虚构美妆品牌 LUMIÈRE 的独立 React、TypeScript、Vite 模板；分支为 `templates/dtc-beauty-lookbook`。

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

Commands and versions are defined in package.json. `pnpm dev` builds and serves static files; rebuild after edits because this preview has no hot reload. Deploy only `dist/`; do not deploy `.ssg/` or dependencies.
命令和版本以 package.json 为准。`pnpm dev` 构建后提供静态预览，不提供热更新，修改后重新构建。只部署 `dist/`，不部署 `.ssg/` 或依赖目录。

## Pages and languages / 页面与语言

Home, lookbook collection/detail, product collection/detail, brand story, checkout preview and not-found pages are registered in `src/pages/registry.json`. Full HTML is generated at build time and React hydrates browser interactions; runtime SSR and SPA fallback are not required.
首页、妆容集合与详情、商品集合与详情、品牌故事、结算预览与未找到页面均注册在 `src/pages/registry.json`。构建时生成完整 HTML，由 React 接管浏览器交互，无需运行时 SSR 或 SPA 回退。

`src/content/config.json` controls enabled languages and prefixes. English initially uses `/`, Chinese `/zh/`, and Korean `/ko/`; the default language never has a prefix. Switch the default through configuration and rebuild. Language switching retains the current page. Complete all enabled dictionaries in `src/content/locales/`.
`src/content/config.json` 控制启用语言及前缀。初始英文位于 `/`，中文为 `/zh/`，韩文为 `/ko/`，默认语言不带前缀。通过配置修改默认语言后重新构建；语言切换保留当前页面，所有启用语言需补齐 `src/content/locales/` 字典。

Serve directory URLs with their `index.html`; relative links and local images support deployment beneath a subpath. Set `siteUrl` to the full deployment base URL (including any subpath) to generate canonical and Open Graph URLs. Leaving it empty avoids inventing a production domain.
目录 URL 需对应各自的 `index.html`；相对链接与本地图片支持子路径部署。将 `siteUrl` 设为完整部署基址（包含子路径）以生成 canonical 与 Open Graph URL，留空时不臆造生产域名。

The local preview redirects unknown extensionless page paths to the configured language's not-found page. Production error routing is a hosting setting: redirect to the appropriate generated `/404/` route. `404.html` can be opened directly at the deployment root; serving it internally at arbitrary nested URLs requires host-specific asset-base handling and is not assumed by this template.
本地预览将无扩展名的未知页面路径跳转到对应配置语言的未找到页面。生产错误路由由托管环境配置，跳转至生成的对应 `/404/` 页面。`404.html` 可在部署根目录直接打开；若在任意嵌套错误路径内部返回该文件，需由托管环境处理资源基址，模板不作此假设。

## Editing map / 修改入口

| Change / 修改 | Entry / 入口 |
| --- | --- |
| Brand and translated copy / 品牌与翻译 | `src/content/locales/*.json`, `src/content/types.ts`, `public/favicon.svg` |
| Shared contact email / 共用联系邮箱 | `src/content/business.json` |
| Looks and related products / 妆容与关联产品 | `collections.items`, `products`, `productIds` in each dictionary / 各语言字典 |
| Image cards and optional videos / 图片卡片与可选视频 | `social.items`, `fanFaves.items` |
| Page composition / 页面组合 | `src/pages/`, `src/sections/`, `src/components/` |
| New page / 新增页面 | `src/pages/registry.json`, `src/pages/components.ts`, page component and `template.json` / 页面组件及模板声明 |
| Layout and design tokens / 布局与设计变量 | `src/styles/tokens.css`, `src/styles/site.css` |
| Images and attribution / 图片与来源 | `public/images/`, `ASSET-CREDITS.json` |

Use stable IDs across languages. `productIds` references real entries in `products`; `lookId` references a look in `collections.items`. Register pages centrally and use `pageUrl(pageId, { id })` for navigation. Keep template.json's advertised paths synchronized with the registry.
各语言使用相同稳定 ID；`productIds` 指向 `products` 中存在的记录，`lookId` 指向 `collections.items` 中的妆容。页面集中注册，导航使用 `pageUrl(pageId, { id })`，并同步 template.json 声明的路径。

## Optional video / 可选视频

Videos are not downloaded into the template. `fanFaves.items[].video` defaults to null: the card shows its local image and links to the look, with no play control. To enable a video, provide a publicly accessible HTTPS media URL and the original source page in `source`; record its provenance and usage terms in ASSET-CREDITS.json. Playback errors fall back to the image. Background autoplay respects reduced-motion preferences.
视频不下载到模板内。`fanFaves.items[].video` 默认为 null，卡片展示本地图片并链接到妆容，不显示播放控件。启用时填写公开可访问的 HTTPS 媒体地址，并在 `source` 填写原始来源页，在 ASSET-CREDITS.json 记录来源与使用条款。播放失败时回退为图片，背景自动播放遵循减少动态效果偏好。

## Demonstration boundaries / 演示边界

Shopping bag and checkout are frontend demonstrations. There is no order, payment, delivery, subscription or photo-based virtual try-on service. Replace example product claims and prices before real business use. Checkout explicitly reports that no order is placed; newsletter submission sends nothing. `business.email` enables an email link only when an actual address is configured.
购物袋与结算是前端演示，未接入订单、支付、配送、订阅或基于照片的虚拟试妆服务。正式使用前替换示例商品声明与价格。结算明确提示未下单，订阅表单不发送数据；只有配置真实 `business.email` 后才启用邮件链接。

The demo bag persists in browser localStorage and synchronizes between tabs. Storage denial falls back to memory; a full page navigation then loses the bag. Current-language product names and prices come from the active dictionary rather than cached translations. Removed products do not appear in the current bag. This is display behavior, not a payment calculation contract.
演示购物袋使用浏览器 localStorage 持久化并跨标签同步。存储被拒绝时退回内存模式，整页导航后会丢失购物袋。商品名称与价格读取当前语言字典，不复用缓存翻译；已移除商品不再展示。这仅是展示行为，不作为支付计价合同。

Code is MIT; local image sources and separate licenses are recorded in ASSET-CREDITS.json. Photography illustrates a fictional demo brand, not actual customer endorsements. Replace it with authorized brand assets before a real launch.
代码采用 MIT，本地图片来源和独立许可记录于 ASSET-CREDITS.json。摄影用于虚构品牌演示，不代表真实客户背书；正式上线前替换为已授权品牌素材。

Authoring rules belong in AGENTS.md and visual guidance in DESIGN.md. Automated checks cover content, routing, generated links/anchors, bag snapshots/storage behavior, template identity and common editing scenarios. Desktop/mobile visuals and complete browser interactions still require acceptance.
编写约束见 AGENTS.md，视觉规范见 DESIGN.md。自动检查覆盖内容、路由、生成链接与锚点、购物袋快照与存储行为、模板身份及常用修改场景；桌面、移动端视觉与完整浏览器交互仍需验收。
