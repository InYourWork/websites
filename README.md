# Ember & Wick

A React storefront template with a 3D fragrance collection, product pages, search, a persistent basket and demonstration checkout. Build output is independently hostable static HTML and assets.

React 香氛电商模板，包含 3D 系列展示、商品页面、搜索、持久化购物袋和演示结算。构建产物为可独立托管的静态 HTML 与资源。

## Start / 开始

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm test
pnpm preview
```

Use `pnpm dev` for development. The Vite development server uses its fallback; validate direct links with the built output and an ordinary static server before delivery. Run `pnpm typecheck` during editing and `git diff --check` before committing. `pnpm test` runs source-level behavior checks without generated output. `pnpm build` also verifies the generated static pages.

开发使用 `pnpm dev`。Vite 开发服务使用页面回退；交付前须以构建产物和普通静态服务验证直接链接。修改过程中运行 `pnpm typecheck`，提交前运行 `git diff --check`。`pnpm test` 执行不依赖构建产物的行为检查，`pnpm build` 同时验证生成的静态页面。

## Editing map / 修改入口

| Area / 内容 | Entry / 入口 |
| --- | --- |
| Brand and languages / 品牌与语言 | `src/content/config.json` |
| Copy and product translations / 文案与商品翻译 | `src/content/locales/*.json` |
| Prices, shipping, stores and 3D placement / 价格、配送、门店与 3D 布局 | `src/content/catalog.ts` |
| Pages / 页面 | `src/pages/`, `src/App.tsx` |
| Paths and generation / 路径与页面生成 | `src/pages/paths.ts`, `src/entry-server.tsx`, `scripts/prerender.mjs` |
| Shared chrome / 共享界面 | `src/components/` |
| Styling / 样式 | `src/styles/global.css` |
| Scene and viewer / 场景与查看器 | `src/three/` |
| Assets / 素材 | `public/models/`, `public/products/` |
| Order adapter / 订单适配器 | `src/integrations/sdk.js` |

Enabled locales and the default locale come from configuration. The default language has no URL prefix; other languages use their full locale codes. Language changes preserve the current page. To keep one language, update configuration, then remove the unused dictionaries. Do not rename stable product IDs between languages.

启用语言和默认语言由配置决定。默认语言不带路径前缀，其他语言使用完整语言代码；切换语言保持当前页面。仅保留一种语言时，先修改配置，再删除未使用字典。商品 ID 在各语言间保持一致。

For a new product, add its shared data and all enabled translations, provide a matching `public/products/<id>.png`, and optionally register a GLB in `src/three/models.ts`. The hero uses calibrated `box` and `CUT_POSE` values: tune these visually when changing the 3D collection. Product renders contain artwork and labels; replace or re-render them when changing the brand. The product catalog is not a promise that an arbitrary new model fits the original scene automatically.

新增商品时，添加共享数据和所有启用语言的翻译，提供对应的 `public/products/<id>.png`，并按需在 `src/three/models.ts` 注册 GLB。首页使用校准后的 `box` 和 `CUT_POSE`；修改 3D 系列时须视觉调整。商品渲染图包含图案和标签，更换品牌时须替换或重新渲染图片。新增商品不代表任意模型都能自动适配原场景。

To add a static page, create a component in `src/pages/`, register its route name in `src/router.ts`, its path in `src/pages/paths.ts`, and its component in `src/App.tsx`. Add `meta.<route>` in every enabled dictionary and a navigation link where appropriate. The static generator discovers the path table; products are generated from the catalog.

新增静态页时，在 `src/pages/` 创建组件，在 `src/router.ts` 注册路由名称，在 `src/pages/paths.ts` 注册路径，并在 `src/App.tsx` 注册组件。在各启用语言字典补齐 `meta.<route>`，按需添加导航链接。静态生成器读取路径表，商品页面由商品目录生成。

## Commerce boundary / 电商边界

Checkout is a UI demonstration. By default it submits nothing, collects no payment and keeps the basket when the service is unavailable. A backend must explicitly return a successful order reference before the UI confirms an order. Payment processing, hosted payment fields, stock checks, shipping validation and server-side pricing are not implemented. Never put service secrets in the frontend. Demo store addresses and commercial claims must be replaced or verified before launch.

结算是界面演示。默认不提交、不收款，服务不可用时保留购物袋。只有后端明确返回成功订单编号才显示订单确认。支付处理、托管支付字段、库存校验、配送验证和服务端价格核算尚未实现。不得将服务端密钥放入前端。上线前须替换或核实演示门店地址与商业声明。

The basket stores only product IDs and quantities in localStorage, scoped by the site's base path. Delivery details are not persisted. Cart changes in another open tab are read on the next page load.

购物袋只在 localStorage 保存商品 ID 和数量，并按站点基础路径隔离，不持久化配送信息。其他标签页的购物袋修改在下次页面加载时读取。

Fonts use Google Fonts with local/system fallbacks; this is the only external visual dependency. See [ASSET-CREDITS.json](ASSET-CREDITS.json), [LICENSE](LICENSE), [DESIGN.md](DESIGN.md) and [AGENTS.md](AGENTS.md).

字体使用 Google Fonts，并提供本地／系统字体回退，是唯一的外部视觉依赖。参见 [ASSET-CREDITS.json](ASSET-CREDITS.json)、[LICENSE](LICENSE)、[DESIGN.md](DESIGN.md) 和 [AGENTS.md](AGENTS.md)。
