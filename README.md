# B2B Digital Manufacturing / B2B 数字化制造

A standalone React, TypeScript and Vite template for a fictional precision manufacturing company, VANTOR. This branch is `templates/b2b-digital-manufacturing`.
面向虚构精密制造企业 VANTOR 的独立 React、TypeScript、Vite 模板；分支为 `templates/b2b-digital-manufacturing`。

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

Commands and versions are defined in package.json. `pnpm dev` builds and serves the static output; it does not hot reload. Rebuild after editing. Deploy only `dist/`; `.ssg/` is temporary build output.
命令和版本以 package.json 为准。`pnpm dev` 构建后提供静态预览，不提供热更新；修改后重新构建。只部署 `dist/`，`.ssg/` 是构建中间目录。

## Pages and languages / 页面与语言

The site includes home, service collection/detail, industry collection/detail, case-study collection/detail and contact pages. Routes and metadata fields are registered in `src/pages/registry.json`; reusable sections live in `src/sections/`.
站点包含首页、服务集合与详情、行业集合与详情、案例集合与详情以及联系页。路由和元数据字段集中注册于 `src/pages/registry.json`，复用区块放在 `src/sections/`。

`src/content/config.json` selects the default language and enabled prefixes. English initially uses `/`; Chinese uses `/zh/` and Korean `/ko/`. The default language has no prefix. Switching languages retains the page. Change this configuration and rebuild to change the default language; complete each enabled dictionary in `src/content/locales/`.
`src/content/config.json` 指定默认语言与启用语言的前缀。初始英文位于 `/`，中文为 `/zh/`，韩文为 `/ko/`；默认语言不带前缀。切换语言保留当前页面。修改配置并重新构建即可更换默认语言，所有启用语言需补齐 `src/content/locales/` 字典。

Complete HTML is generated at build time; React hydrates interactive controls. Hosting must resolve directory URLs to `index.html`. Links and assets are relative so the same output works under a deployment subpath, without runtime SSR or SPA fallback.
构建时生成完整 HTML，React 接管交互控件。托管环境需将目录 URL 解析到 `index.html`；链接和资源采用相对路径，支持子路径部署，无需运行时 SSR 或 SPA 回退。

## Editing map / 修改入口

| Change / 修改 | Entry / 入口 |
| --- | --- |
| Brand, navigation and translated copy / 品牌、导航和翻译 | `src/content/locales/*.json`, `src/content/types.ts`, `public/favicon.svg` |
| Shared contact email / 共用联系邮箱 | `src/content/business.json` |
| Services, industries and cases / 服务、行业与案例 | `services.items`, `industries.items`, `cases.items` in each dictionary / 各语言字典 |
| Page composition / 页面组合 | `src/pages/`, `src/sections/`, `src/components/` |
| New page / 新增页面 | `src/pages/registry.json`, `src/pages/components.ts`, page component and `template.json` / 页面组件及模板声明 |
| Colors, spacing and responsive layout / 配色、间距与响应式 | `src/styles/tokens.css`, `src/styles/site.css` |
| Images and attribution / 图片与来源 | `public/images/`, `ASSET-CREDITS.json` |

Use stable record IDs in every language. Service references in industries and cases must identify real entries. A detail route uses a `{id}` path and a `collection` field in the page registry; link with `pageUrl(pageId, { id })`. Keep advertised routes in template.json synchronized.
各语言使用相同稳定记录 ID；行业和案例中的服务引用必须指向存在的记录。详情路由在页面注册表中使用 `{id}` 路径和 `collection` 字段，通过 `pageUrl(pageId, { id })` 链接；同步 template.json 中声明的页面。

## Demonstration boundaries / 演示边界

The inquiry form validates fields and displays a local preview only. It does not submit, upload files, store records or promise a response. `business.email` defaults to null; configure an actual address to enable email contact. Connect a real service before offering submissions. For other contact channels, set both `value` and `state` (`configured` or `unconfigured`).
询盘表单仅校验字段并展示本地预览，不提交、不上传文件、不存储记录，也不承诺回复。`business.email` 默认为 null，填入真实邮箱后启用邮件联系。提供正式提交能力前需接入真实服务。其他联系渠道同时配置 `value` 与 `state`（`configured` 或 `unconfigured`）。

Replace demonstration capabilities, certifications, cases and business copy with verified company information. Stock photography is illustrative. Code is MIT; asset sources and separate licenses are recorded in ASSET-CREDITS.json. Configure domain-dependent canonical URLs and sitemap requirements when deploying a real site; no production domain is assumed here.
正式使用前，将演示能力、认证、案例与业务文案替换为已核实的企业信息；图库照片仅作示意。代码采用 MIT，素材来源与单独许可记录于 ASSET-CREDITS.json。实际部署时按域名补充 canonical 和 sitemap 配置，模板不预设生产域名。

Authoring rules belong in AGENTS.md and visual guidance in DESIGN.md. Tests cover content, locale routing, generated links/anchors, template identity and common edits (changing the default language, single-language output, email, branding, records and pages). Desktop/mobile layout and browser interactions still need visual acceptance.
编写约束见 AGENTS.md，视觉规范见 DESIGN.md。测试覆盖内容、语言路由、生成链接与锚点、模板身份及常用修改（默认语言、单语言、邮箱、品牌、记录与页面）；桌面与移动端布局以及浏览器交互仍需视觉验收。
