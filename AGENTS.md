# Lanterns template / Lanterns 模板

Read README.md, DESIGN.md and template.json before editing. Keep this project independently installable and buildable; do not import neighboring repositories or platform services.
修改前阅读 README.md、DESIGN.md 与 template.json。保持项目独立安装构建，不引用相邻仓库或平台服务。

- Use pnpm and its generated lockfile. Runtime and commands belong in package.json.
  使用 pnpm 与其生成的 lockfile，运行时和命令以 package.json 为准。
- Preserve the 3D gallery visual direction. Keep geometry and input separate from React page composition.
  保留 3D 画廊视觉方向，几何和输入与 React 页面组合分离。
- Generate complete static HTML and relative links/assets. WebGL runs only in the browser; no runtime SSR or SPA fallback.
  生成完整静态 HTML 与相对链接和资源；WebGL 仅在浏览器运行，无运行时 SSR 或 SPA 回退。
- Keep enabled languages complete, including product copy and metadata. Default language and prefixes are configured, never inferred from browser preferences.
  补齐启用语言的商品文案及元信息；默认语言和前缀由配置决定，不从浏览器偏好推断。
- Preserve stable product/option IDs across languages. Keep demo transactions explicitly non-operational; never generate fake order confirmations or add credentials.
  各语言保持稳定商品和选项 ID；演示交易明确不执行，不生成虚假订单确认，不添加凭据。
- Register routes and components together. Validate relative links and images under subpath deployment.
  同步注册路由与组件，验证子路径部署中的相对链接和图片。
- Keep assets local and record provenance; preserve copyright and license notices. Record asset sources accurately.
  素材本地化并记录来源，保留版权与许可声明，准确记录素材来源。
- Keep shadows and transforms within padded scroll containers. Respect reduced motion and ensure gallery navigation is usable on small screens.
  滚动容器留足阴影与变换空间，遵循减少动态效果偏好，保证小屏画廊导航可用。
- Use bilingual English/Chinese explanatory comments and documentation. Format code for readable diffs.
  解释性注释及文档采用英中双语，格式化代码以便审阅。
- Run pnpm format:check, pnpm test, pnpm typecheck, pnpm build and relevant edit/browser checks. Do not count a source-regex assertion as behavioral acceptance.
  执行格式、测试、类型检查、构建及相关编辑和浏览器验收，不以源码正则断言替代行为验收。
- Do not commit generated output, dependencies, credentials or local data. Do not commit or push without user instruction.
  不提交生成产物、依赖、凭据或本地数据，未经用户要求不提交推送。
