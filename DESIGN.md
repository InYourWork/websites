# Wisteria garden design / 紫藤花园设计

Use an immersive wisteria canopy as the home page, followed by separate project, story, garden and visit pages. Preserve the template’s garden showcase scope.
首页采用沉浸式紫藤花廊，项目、故事、园区和参观内容使用独立页面；保留花园展示的模板定位。

- Use purple accents, pale surfaces and botanical imagery. Design values live in `src/styles/tokens.css`; canopy styling lives in `src/styles/canopy.css`.
  使用紫色强调、浅色底面与植物素材；设计变量位于 `src/styles/tokens.css`，花廊样式位于 `src/styles/canopy.css`。
- Keep the WebGL experience optional: preserve the poster fallback for reduced motion or unavailable WebGL. Start audio only after visitor interaction.
  WebGL 为可选体验：减少动态效果或 WebGL 不可用时保留海报降级；音频仅在访客交互后启动。
- Keep navigation and language selection usable at desktop and mobile widths. Content pages use normal document scrolling.
  桌面和移动端都应能使用导航及语言选择；内容页采用正常文档滚动。
- Keep image provenance in `ASSET-CREDITS.json`. Photos and projects illustrate a fictional brand; do not present them as real clients or premises.
  素材来源集中于 `ASSET-CREDITS.json`；照片与案例用于虚构品牌演示，不宣称为真实客户或场地。
- Preserve native links, buttons and visible focus. Do not add simulated booking success or fabricated business contact details.
  保留原生链接、按钮和可见焦点；不添加模拟预约成功或虚构的业务联系方式。
