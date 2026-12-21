---
name: lucian-uxui
description: 在离线组件库中搜索 Lucian UX/UI 界面组件并获取原始代码，用于界面设计和实现。
---

# Lucian UX/UI 离线组件

调用技能后，以返回的 `resourceBase.path`（包含本 SKILL.md 的目录）为基准，向上两级定位插件根目录，再将 `scripts/cli.mjs` 拼成绝对路径。用引号包住该路径，可从任何会话工作目录运行：

```text
node "<插件根目录的绝对路径>/scripts/cli.mjs" search 关键词
node "<插件根目录的绝对路径>/scripts/cli.mjs" get 001
node "<插件根目录的绝对路径>/scripts/cli.mjs" tokens
```

先搜索并获取组件；移植时获取完整 tokens，将浅色、深色变量和 `.ux` 基础规则加入项目或映射到项目主题。保留组件及 tokens 的作者署名和 MIT 许可证，按目标项目的无障碍要求适配并验证。资源包须保留原目录结构和构建后的 `lib/catalog.json`；如该文件缺失，在插件根目录运行 `node scripts/build.mjs`。
