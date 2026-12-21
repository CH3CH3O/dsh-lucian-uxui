# 使用与开发指南

## 适用范围与部署

本项目提供 480 个组件的中文目录、组件源码、受限交互预览和本地 CLI。组件与目录数据基于随项目保存的固定上游版本；少量示例姓名和联系方式已替换为虚构姓名及 example.com 保留域地址。中文翻译覆盖名称与简介，组件源代码并未翻译。

截至本机部署验收时，DSH 使用本地项目链接加载过侧栏，验证过目录数量、搜索和 001 交互；技能入口单独部署到本机 `~/.dsh/skills/lucian-uxui/SKILL.md` 后可加载。它是特定机器和当时宿主的验证记录，不保证当前状态或其他环境可用。已验证离线打包、解包后的 CLI，以及隔离 DSH Web profile 从本地解包目录加载后的 480 条侧栏目录和新会话技能候选。测试使用手动配置本地包，不等于已验证通用一键安装步骤。

在已成功加载的 DSH 宿主中，打开「Lucian 组件库」，搜索或筛选条目，选择组件查看预览及源码；复制按钮失败时可从源码框手动复制。

## CLI 与技能

在包含 Node.js 和构建产物的项目根目录执行：

```sh
node scripts/cli.mjs list
node scripts/cli.mjs search 按钮
node scripts/cli.mjs get 001
node scripts/cli.mjs tokens
```

`list` 列出目录；`search` 匹配编号、分类、名称、标签及简介；`get` 按编号输出本地组件代码；`tokens` 输出完整上游 CSS，包含明暗主题、`.ux` 基础规则和许可署名。移植时保留上游版权及 MIT 许可，并自行验证目标项目的主题、依赖和无障碍适配。

技能入口见 [SKILL.md](../skills/lucian-uxui/SKILL.md)。仅复制该文件不足以运行：部署资源时须保留技能目录相对插件根目录的位置，以及 `scripts/cli.mjs` 和 `lib/catalog.json`；构建还依赖 `scripts/`、`src/`、`translations/` 和 `vendor/`。插件包含技能提供器，通过 DSH 的 skills 服务注册此技能；隔离 Web profile 的新会话 `/lucian` 菜单已显示该技能。技能被宿主加载后，以其提供的 `resourceBase.path` 向上两级找到插件根目录，并用带引号的 CLI 绝对路径调用；若目录数据缺失，先在完整源码树根目录构建。

## 安全与限制

预览在 `sandbox="allow-scripts"` iframe 中执行组件的内联脚本，使用独立的不透明源，没有宿主数据或通用桥；CSP 不允许外部脚本，但允许 HTTP(S) 网络连接及部分远程样式、图片、字体和媒体。请求可能到达第三方或浏览器可访问的本地网络并暴露请求信息。它不是网络隔离或操作系统隔离。

- 只输入模拟数据，不输入真实、敏感或生产数据。
- 表单提交、弹窗、顶层导航和子框架受限；依赖它们或外部服务的组件可能不完整。
- 组件复制到其他项目后不再受本预览沙箱约束，应自行审查脚本、网络资源和行为。
- 本地目录和 CLI 不提供远程组件检索或同步功能；预览的网络访问不代表这些功能存在。

## 构建和测试

在包含 `tests/` 的源码仓库根目录运行以下命令。发行包包含构建资源，但不包含测试文件，因此发行包中只能运行构建命令，不能运行这些测试命令。

```sh
node scripts/build.mjs
npm test
```

构建从固定版本的本地 vendor 读取目录、源码和 tokens，结合三份翻译检查覆盖率，写入 `lib/catalog.json`、`lib/client.js` 和 `lib/index.js`。构建无需联网，会覆盖这些生成物。`npm run build` 与构建命令等价；`npm test` 运行目录、技能提供器、技能和浏览器预览回归测试。

浏览器预览测试包含在 `npm test` 中，也可单独运行 `node tests/preview.test.mjs`；需要支持该测试的 Node.js 及 Chrome，默认路径为 `C:/Program Files/Google/Chrome/Application/chrome.exe`，可通过 `CHROME_PATH` 指定 Chrome。该测试会在测试目录创建并清理临时浏览器配置。

## 来源与许可

上游 [Lucian UX/UI Prompt](https://github.com/Seokwoooo/lucian-uxui-prompt) 和 [Lucian UX/UI Skill](https://github.com/Seokwoooo/lucian-uxui) 的固定提交及许可证链接见[项目首页](../README.md#来源与许可)。两者使用 MIT，Copyright (c) 2026 Seokwoooo；再分发上游代码及 tokens 时保留相应声明。

插件自有代码采用的 MIT 许可证（Copyright (c) 2026 CH3CH3O）随发行包保存在根目录 [LICENSE](../LICENSE)。
