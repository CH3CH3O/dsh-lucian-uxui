# Lucian UX/UI 离线组件库

面向 DeepSeek Harness（DSH）的本地组件目录：浏览 480 个 Lucian UX/UI 组件的中文名称与简介，搜索、分类、查看交互预览并复制上游源码。也可通过本地 CLI 或技能检索组件。目录和构建输入位于本地；**交互预览允许联网，不等于断网沙箱**。

## 功能与使用

- 在 DSH 侧栏打开「Lucian 组件库」，按名称、用途或编号搜索，也可按分类筛选；选择条目后查看预览和源码。
- 复制的是基于固定上游版本的组件代码；少量示例姓名和联系方式已在本地替换为虚构姓名及 example.com 保留域地址。目录翻译不改变代码。将组件用于项目时，请审查代码与外部资源，并适配主题、依赖和无障碍要求。
- CLI 支持 `list`、`search`、`get` 和 `tokens`；技能依赖完整目录结构和本地 CLI。操作步骤见[使用与开发指南](docs/usage-and-development.md)。

## 部署现状

截至本机部署验收时，DSH 曾通过本地项目链接加载侧栏，验证了 480 条目录、搜索和 001 的交互；技能入口另行部署于本机技能目录并验证可加载。发布包包含技能提供器与运行资源。隔离 DSH Web profile 从解包目录加载后，侧栏显示 480 条组件，新会话的 `/lucian` 菜单显示技能；也验证了离线打包和解包后 CLI。该验证通过手动配置本地包完成，并非已验证的一键安装方案。

## 安全边界

交互预览会执行组件内联脚本，可向 HTTP(S) 地址发起请求，包括浏览器可访问的本地网络；请求可能泄露信息。**仅使用模拟数据，勿输入真实、敏感或生产数据。** iframe 使用仅允许脚本的 sandbox 和不透明源，不加载外部脚本；表单提交、弹窗、顶层导航及子框架受限，依赖外部服务或这些能力的组件可能无法完整运行。详见[安全与限制](docs/usage-and-development.md#安全与限制)。

## 开发

需要 Node.js。以下测试命令仅适用于包含 `tests/` 的源码仓库；发行包不包含测试文件。在源码仓库根目录运行：

```sh
node scripts/build.mjs
npm test
node scripts/cli.mjs search 按钮
node scripts/cli.mjs get 001
node scripts/cli.mjs tokens
```

构建读取本地 vendor 和三份 `translations/`，检查翻译覆盖率并写入 `lib/`，无需联网。`npm test` 运行目录、技能提供器、技能和浏览器预览回归测试；预览测试需要 Chrome。更多测试条件见[使用与开发指南](docs/usage-and-development.md#构建和测试)。

## 来源与许可

- 上游 [Lucian UX/UI Prompt](https://github.com/Seokwoooo/lucian-uxui-prompt)，固定提交 `8749838ddc0987a0f7356ba9e2968fe419e7e06a`；[许可证](vendor/lucian-uxui-prompt-8749838ddc0987a0f7356ba9e2968fe419e7e06a/LICENSE)。
- 上游 [Lucian UX/UI Skill](https://github.com/Seokwoooo/lucian-uxui)，固定提交 `36f9a57dac3bee6b74c83a362d51479c3041bde4`；[许可证](vendor/lucian-uxui-36f9a57dac3bee6b74c83a362d51479c3041bde4/LICENSE)。两者均为 MIT，Copyright (c) 2026 Seokwoooo。复制或再分发时保留相关版权和许可声明。
- 插件自有代码的 MIT 许可证（Copyright (c) 2026 CH3CH3O）保存在根目录 [LICENSE](LICENSE)。
