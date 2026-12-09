---
id: "c3abf16baef480e0"
title: "Framer AI Notes Sidebar"
category: "Motion"
category_zh: "动效"
creator: "@benjaminnathan"
source_url: "https://x.com/benjaminnathan/status/2069724377629765813"
poster: "https://media.spacedesign.art/media/c3abf16baef480e0.jpg"
video: "https://media.spacedesign.art/media/c3abf16baef480e0.mp4"
card_url: "https://spacedesign.art/card/inspiration/c3abf16baef480e0"
tags: ["Dark UI", "Agent panel", "Activity log", "Two-column layout", "Rounded card", "Primary call-to-action", "Secondary text", "Fade-in motion"]
tags_zh: ["深色界面", "智能体面板", "执行日志", "双栏布局", "圆角卡片", "主操作按钮", "辅助文字", "淡入动效"]
---

# Framer AI Notes Sidebar

> **Category**: Motion (动效) · **Creator**: [@benjaminnathan](https://x.com/benjaminnathan) · [Original Post](https://x.com/benjaminnathan/status/2069724377629765813) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/c3abf16baef480e0)

<p><a href="https://spacedesign.art/card/inspiration/c3abf16baef480e0"><img src="https://media.spacedesign.art/media/c3abf16baef480e0.jpg" alt="Framer AI Notes Sidebar" width="720" /></a></p>

**Tags**: `Dark UI` `Agent panel` `Activity log` `Two-column layout` `Rounded card` `Primary call-to-action` `Secondary text` `Fade-in motion`
**标签**: `深色界面` `智能体面板` `执行日志` `双栏布局` `圆角卡片` `主操作按钮` `辅助文字` `淡入动效`

## Overview / 设计概览

深色 AI 工作台把项目索引、执行过程和发布操作放在一屏，专业且有呼吸感。

## Prompt for AI Agents (English)

```text
Design a dark Framer-style AI web editor. Use a black top navigation, a left project index with dates, titles, muted descriptions, and a blue-orange-pink mountain cover, and a right AI Agent panel with tabs, a dropdown, a user instruction bubble, and a step-by-step execution log. Use a near-black background, dark gray rounded cards, white primary text, medium-gray helper text, and a bright blue primary button. Keep it restrained with generous whitespace, with content fading in and sliding up on load.
```

## Agent 复刻提示词（中文）

```text
设计一个深色 Framer 风格 AI 网页编辑器。顶部黑色导航，左侧显示项目索引、日期、标题、灰色描述和蓝橙粉山形封面，右侧是 AI Agent 面板，含标签页、下拉框、用户指令气泡、分步执行日志。使用近黑背景、深灰圆角卡片、白色主文字、中灰辅助文字、亮蓝主按钮。整体克制、留白充足，内容加载时淡入上移。
```

## Design Highlights / 设计亮点

- **深色层级**: 主背景近黑，右侧用稍亮深色卡片分区，文字分纯白和中灰，信息密但不挤。
- **双栏任务流**: 左侧项目笔记按日期、标题、描述、图片排列，右侧显示 Agent 状态，操作路径清楚。
- **高饱和视觉点缀**: 界面克制，仅用蓝色 Publish 按钮和蓝橙粉山形图打破沉闷，焦点集中。
- **AI 过程透明**: Thought、Explored、Edited、Reviewed 分步骤展示，让自动化操作可信、可追踪。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `Dark UI` | 深色界面 | 用黑色和深灰做底，降低视觉刺激。 |
| `Agent panel` | 智能体面板 | 展示 AI 当前任务、步骤和结果的区域。 |
| `Activity log` | 执行日志 | 按时间记录系统做过哪些操作。 |
| `Two-column layout` | 双栏布局 | 页面分成主内容区和辅助控制区。 |
| `Rounded card` | 圆角卡片 | 用大圆角把信息装进独立容器。 |
| `Primary call-to-action` | 主操作按钮 | 页面最想让用户点击的高亮按钮。 |
| `Secondary text` | 辅助文字 | 用灰色降低优先级的说明文字。 |
| `Fade-in motion` | 淡入动效 | 元素从透明逐渐出现的过渡效果。 |

## Techniques / 实现手法

- **CSS Grid 双栏布局**: 左侧约三分之二放内容流，右侧约三分之一放 AI 面板；卡片圆角大致 16 到 24px。
- **半透明深色控件**: 输入框和消息卡用 #1f1f1f 一类深灰，配合细微边框和 12 到 20px 圆角。
- **状态时间线**: AI 步骤用 0.2 到 0.4 秒淡入和轻微上移，配合灰色辅助文字形成执行日志。
- **按钮反馈**: 主按钮使用亮蓝底白字，hover 时亮度微升，点击可加 120ms 缩放反馈。

## Best Used For / 适用场景

- AI 建站或文档编辑工作台
- 自动化任务执行结果页
- 创意项目内容管理后台

## Pitfalls to Avoid / 避坑提醒

- 深色卡片亮度太接近，层级会糊
- AI 步骤过多时不要全量抢主视觉

## Practice Exercise / 动手练习

给自己产品做一个 AI 操作侧栏：放指令、当前状态、三步日志，并设置 200ms 淡入。

---

Credits belong to [@benjaminnathan](https://x.com/benjaminnathan/status/2069724377629765813). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
