# Template editing rules / 模板修改规则

- Read README, DESIGN, template.json and the relevant content/configuration before editing. Keep this branch focused on one storefront.
  修改前阅读 README、DESIGN、template.json 及相关内容／配置。本分支只维护一套电商模板。
- Prefer content and configuration changes to engine edits. Keep product IDs stable and cover every enabled locale. Do not hardcode English as a fallback that prevents deleting unused dictionaries.
  优先修改内容和配置，不为文案调整改写引擎。保持商品 ID 稳定，覆盖全部启用语言。不得硬编码英文回退而阻止删除未使用字典。
- Preserve the 3D design and full ecommerce interface. Do not pretend that demo checkout processes payments or orders. Never clear a basket on failed/unconfigured submission, and never place service secrets in browser code.
  保留 3D 设计和完整电商界面，不把演示结算描述为真实支付或下单。提交失败／未配置时不得清空购物袋，浏览器代码不得包含服务密钥。
- Build actual static HTML for each page and language. All links and assets must work on an ordinary static server under a nested base path. Keep deployment and host-specific SDKs outside the template.
  为每个页面与语言生成真实静态 HTML。链接与资源须在普通静态服务的嵌套路径下工作。模板不包含部署逻辑或主站专用 SDK。
- Keep docs and explanatory comments in adjacent English and Chinese. Preserve license notices. Do not add workflow reports, dependencies, build output or unrelated templates to source.
  文档及解释性注释采用相邻的英文和中文，保留许可声明。源码不加入流程报告、依赖目录、构建输出或其他模板。
- Use pnpm. Run typecheck, build and tests after functional changes. Test mobile/desktop interactions and direct deep links. For language, catalog or routing changes, also verify a changed default locale, a single remaining dictionary, a new product and a new page in an isolated copy.
  使用 pnpm。功能修改后运行类型检查、构建与测试，验收手机／桌面交互及直接深层链接。语言、商品或路由变更还须在隔离副本验证切换默认语言、只保留单一字典、新增商品和新增页面。
- Commit and push only when requested. Stage explicit task files and preserve unrelated changes.
  仅在要求时提交和推送，明确暂存任务文件，保留无关改动。
