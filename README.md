# OVERRAND / 越野品牌展示

An independent React and TypeScript static template for a fictional electric off-road brand. It includes a home page, vehicle collection and details, a story page and optional contact integration. The brand, vehicles and figures are demonstration content.
独立的 React 与 TypeScript 静态模板，展示虚构的电动越野品牌，包含首页、车型列表与详情、品牌故事及可选联系接口。品牌、车型和数据均为演示内容。

## Commands / 命令

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm test
pnpm typecheck
pnpm build
pnpm test:edits
pnpm format:check
```

Commands and dependency versions are defined in package.json and pnpm-lock.yaml. `dev` builds a static preview without hot reload; rebuild after editing. Deploy only `dist/`; `.ssg/` is intermediate output.
命令与依赖版本以 package.json 和 pnpm-lock.yaml 为准。`dev` 构建静态预览，不提供热更新；修改后重新构建。仅部署 `dist/`，`.ssg/` 为中间产物。

## Editing map / 修改入口

| Task / 任务 | Source / 来源 |
| --- | --- |
| Copy, branding, vehicle data, metadata / 文案、品牌、车型与元信息 | `src/content/locales/` |
| Enabled languages and default / 启用语言与默认语言 | `src/content/config.json` |
| Contact and SDK switch / 联系方式与 SDK 开关 | `src/content/business.json` |
| Content contracts / 内容类型 | `src/content/types.ts` |
| Page paths and registration / 页面路径与注册 | `src/pages/registry.json`, `src/pages/components.ts` |
| Page sections / 页面区块 | `src/sections/` |
| Theme and layout / 主题与布局 | `src/styles/` |
| Scroll effects / 滚动动效 | `src/motion.ts` |
| Static generation / 静态生成 | `scripts/generate.mjs`, `src/render.tsx` |
| Images and favicon / 图片与站点图标 | `public/`, `ASSET-CREDITS.json` |

Keep content changes consistent across enabled languages. Preserve stable vehicle IDs across dictionaries. Replace demo copy, metadata, images and favicon for a real brand.
内容修改须同步所有启用语言，各字典保持车型 ID 一致。用于真实品牌时替换演示文案、元信息、图片和站点图标。

## Languages and pages / 语言与页面

English is the initial default without a path prefix. Chinese and Korean use their configured prefixes. Change the default or remove languages in config and rebuild; unused dictionaries can be removed. Language switching preserves the current page and valid anchor.
初始默认英文不带路径前缀，中文与韩文使用配置中的前缀。修改默认语言或删除语言后重新构建，可移除未启用字典。切换语言保留当前页面及有效锚点。

React generates full static HTML and hydrates browser interactions. Hosting must serve directory `index.html`; runtime SSR and SPA fallback are unnecessary. Relative assets and links support subpath hosting.
React 生成完整静态 HTML，并接管浏览器交互。托管服务须支持目录 `index.html`，无需运行时 SSR 或 SPA 回退。相对资源与链接支持子路径部署。

To add a page, export a component in `pages/components.ts` and register its ID, relative directory path, component name and title field in `pages/registry.json`. Use `pageUrl(pageId)` for links. Collection entries use `{id}` and stable records; update all dictionaries and metadata. Page output checks validate links and anchors.
新增页面时在 `pages/components.ts` 导出组件，在 `pages/registry.json` 注册 ID、相对目录路径、组件名及标题字段，通过 `pageUrl(pageId)` 生成链接。集合详情使用 `{id}` 与稳定记录，同步字典及元信息。产物测试校验链接和锚点。

`test:edits` checks alternate default and single-language builds, dictionary removal, brand/contact changes, new collection items and page registration in isolated copies. Verify desktop/mobile motion, navigation and form behavior separately in a browser, including reduced motion.
`test:edits` 在隔离副本检查切换默认语言、单语言构建、字典删除、品牌与联系配置修改、新增集合内容及页面注册。桌面和移动端动效、导航与表单需另外使用浏览器验收，包括减少动态效果模式。

## Backend and assets / 后端与素材

No backend is connected by default. Contact submissions remain offline until the explicit SDK switch is enabled and a real implementation is ready. See [SDK integration](src/integrations/README.md). This template does not implement vehicle reservations, orders or payments.
默认未连接后端。仅显式开启 SDK 且真实实现就绪后才提交联系表单，参见 [SDK 接入](src/integrations/README.md)。模板不提供车辆预订、订单或支付服务。

Code licensing is in LICENSE. Image provenance is recorded in ASSET-CREDITS.json; generated artwork is supplied as demo content. Fonts load from Google Fonts, so typography depends on external network availability and uses system fallbacks. See DESIGN.md for visual guidance and AGENTS.md for authoring rules.
代码许可见 LICENSE，图片来源见 ASSET-CREDITS.json；生成图片用于演示。字体从 Google Fonts 加载，依赖外网可用性并提供系统字体回退。视觉约定见 DESIGN.md，编写规则见 AGENTS.md。
