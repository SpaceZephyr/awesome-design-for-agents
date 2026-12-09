---
id: "c052cb8cc023dbda"
title: "Rex Multiplexing Interface"
category: "Product"
category_zh: "产品"
creator: "@spottedinprod"
source_url: "https://x.com/spottedinprod/status/2130332960624935212"
poster: "https://media.spacedesign.art/media/c052cb8cc023dbda.jpg"
video: "https://media.spacedesign.art/media/c052cb8cc023dbda.mp4"
card_url: "https://spacedesign.art/card/inspiration/c052cb8cc023dbda"
tags: ["session grouping", "device switcher", "terminal log", "handoff", "mobile utility", "status summary", "expandable list"]
tags_zh: ["会话分组", "设备切换", "终端日志", "Handoff", "移动端工具", "状态摘要", "可展开列表"]
---

# Rex Multiplexing Interface

> **Category**: Product (产品) · **Creator**: [@spottedinprod](https://x.com/spottedinprod) · [Original Post](https://x.com/spottedinprod/status/2130332960624935212) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/c052cb8cc023dbda)

<p><a href="https://spacedesign.art/card/inspiration/c052cb8cc023dbda"><img src="https://media.spacedesign.art/media/c052cb8cc023dbda.jpg" alt="Rex Multiplexing Interface" width="720" /></a></p>

**Tags**: `session grouping` `device switcher` `terminal log` `handoff` `mobile utility` `status summary` `expandable list`
**标签**: `会话分组` `设备切换` `终端日志` `Handoff` `移动端工具` `状态摘要` `可展开列表`

## Overview / 设计概览

手机端管理多台电脑会话：分组列表可展开，点进 Work 后看到深色终端式日志，底部可切换 MacBook Pro 等设备。

## Prompt for AI Agents (English)

```text
Design an iPhone remote session manager. Home is light gray with MacBook Pro title and grouped rows for Onboarding, SIP MCP, Empty. Opening Work shows a dark screen with a white log card of AI thoughts and commands, plus a bottom MacBook Pro switcher with page dots. Keep it clean and developer-tool like.
```

## Agent 复刻提示词（中文）

```text
设计 iPhone 上的远程会话管理界面。首页浅灰底，标题 MacBook Pro，下列 Onboarding SIP MCP Empty 分组，每行有图标、名称和箭头。点进 Work 后深色背景，中央白卡片展示 AI 思考与命令日志，底部显示 MacBook Pro 和分页点。风格干净偏开发工具。
```

## Design Highlights / 设计亮点

- **设备级首页**: 顶栏是 MacBook Pro 和更多菜单，下面按 Onboarding SIP MCP Empty 分组。
- **可展开分组**: 每组右侧有加号和箭头，可继续添加会话或折叠。
- **会话详情像终端**: 白底圆角卡片里展示 Thought、命令结果和 handoff 细节，信息密度高但仍分段。
- **底部设备切换**: 详情页底部用笔记本图标加 MacBook Pro，旁边分页点切换会话。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `session grouping` | 会话分组 | 按项目或环境归类多个会话。 |
| `device switcher` | 设备切换 | 在多台机器间切换操作目标。 |
| `terminal log` | 终端日志 | 以类命令行方式展示执行过程。 |
| `handoff` | Handoff | 把任务交给另一个 Agent 或环境。 |
| `mobile utility` | 移动端工具 | 把桌面级工作流放到手机查看。 |
| `status summary` | 状态摘要 | 用短句概括当前进度和等待点。 |
| `expandable list` | 可展开列表 | 分组可开合以控制信息量。 |

## Techniques / 实现手法

- **分组列表导航**: 先按环境分桶，再进单会话，降低多 Agent 混乱感。
- **日志卡片化**: 把长输出放进圆角卡片，关键状态加粗，便于扫读。
- **底部上下文条**: 详情页始终显示当前机器，避免不知道命令跑在哪。

## Best Used For / 适用场景

- 手机查看远程开发会话
- 多 Agent 交接状态追踪
- 按机器管理自动化任务

## Pitfalls to Avoid / 避坑提醒

- 日志无层次导致一整块难读
- 缺少当前设备提示造成误操作

## Practice Exercise / 动手练习

做两级页：分组列表和日志详情，详情底栏固定显示设备名。

---

Credits belong to [@spottedinprod](https://x.com/spottedinprod/status/2130332960624935212). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
