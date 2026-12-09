---
id: "cda0a66cda8260de"
title: "Command-to-Query Transition"
category: "Motion"
category_zh: "动效"
creator: "@ZaydenSaaSgtfs"
source_url: "https://x.com/ZaydenSaaSgtfs/status/2079507994124108250"
poster: "https://media.spacedesign.art/media/cda0a66cda8260de.jpg"
video: "https://media.spacedesign.art/media/cda0a66cda8260de.mp4"
card_url: "https://spacedesign.art/card/inspiration/cda0a66cda8260de"
tags: ["Frosted glass", "Action chip", "Bottom sheet", "State transition", "Spring easing", "Elevation shadow", "Tab bar", "Staggered entrance"]
tags_zh: ["毛玻璃", "快捷芯片", "底部弹层", "状态过渡", "弹性缓动", "层级阴影", "标签栏", "依次入场"]
---

# Command-to-Query Transition

> **Category**: Motion (动效) · **Creator**: [@ZaydenSaaSgtfs](https://x.com/ZaydenSaaSgtfs) · [Original Post](https://x.com/ZaydenSaaSgtfs/status/2079507994124108250) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/cda0a66cda8260de)

<p><a href="https://spacedesign.art/card/inspiration/cda0a66cda8260de"><img src="https://media.spacedesign.art/media/cda0a66cda8260de.jpg" alt="Command-to-Query Transition" width="720" /></a></p>

**Tags**: `Frosted glass` `Action chip` `Bottom sheet` `State transition` `Spring easing` `Elevation shadow` `Tab bar` `Staggered entrance`
**标签**: `毛玻璃` `快捷芯片` `底部弹层` `状态过渡` `弹性缓动` `层级阴影` `标签栏` `依次入场`

## Overview / 设计概览

指令输入框转成查询快捷操作，靠浮层和微动效自然承接下一步

## Prompt for AI Agents (English)

```text
Create a light-mode iPhone mobile interface with three bottom tabs: Tasks, Chat, and Library. A white translucent frosted glass command card appears near the bottom, with about 28px corner radius and placeholder text “Create event...”. Below it, show horizontal query chips labeled “Get stock price”, “Search web”, and “Get today’s news”, each with a colorful circular icon. On tap or typing, the card lifts slightly and the chips fade in and slide horizontally in sequence over 280ms with soft easing. Use a light gray background and a clean, restrained style.
```

## Agent 复刻提示词（中文）

```text
做一个 iPhone 移动端浅色界面，底部有 Tasks、Chat、Library 三个标签。屏幕下方弹出白色半透明毛玻璃指令卡片，约 28px 圆角，输入提示为 Create event...，下方横向显示 Get stock price、Search web、Get today’s news 三个快捷查询芯片。点击或输入后，卡片轻微上浮，芯片依次淡入并横向滑入，动画 280ms，柔和缓动，背景浅灰，整体干净克制。
```

## Design Highlights / 设计亮点

- **悬浮卡片**: 白色卡片大致 28px 圆角，带轻阴影和毛玻璃感，浮在浅灰页面上，层级清楚。
- **横向操作芯片**: Get stock price、Search web 等芯片左右排列，左侧彩色圆形图标配黑字，识别很快。
- **底栏弱对比**: 当前 Tasks 用黑色实心图标，Chat 和 Library 用灰色线性图标，状态一眼可分。
- **状态过渡**: 推测动效从输入指令转为查询建议，卡片轻微抬升，选项淡入并横向滑动，打断感弱。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `Frosted glass` | 毛玻璃 | 半透明背景加模糊，能看到背后内容。 |
| `Action chip` | 快捷芯片 | 胶囊形小按钮，用来放常用操作。 |
| `Bottom sheet` | 底部弹层 | 从屏幕底部出现的浮层面板。 |
| `State transition` | 状态过渡 | 界面从一种状态平滑切到另一种状态。 |
| `Spring easing` | 弹性缓动 | 带轻微回弹感的动画速度曲线。 |
| `Elevation shadow` | 层级阴影 | 用阴影表现元素离背景更高。 |
| `Tab bar` | 标签栏 | 应用底部切换主要页面的导航。 |
| `Staggered entrance` | 依次入场 | 多个元素按很小的延迟逐个出现。 |

## Techniques / 实现手法

- **CSS backdrop-filter**: 卡片可用 rgba(255,255,255,0.72) 背景，配合 backdrop-filter: blur(30px)，做出半透磨砂。
- **弹性位移动画**: 卡片 translateY 约 8px，时长 280ms，缓动可用 cubic-bezier(.2,.8,.2,1)，选项延迟 30ms 依次出现。
- **Chip 组件**: 快捷按钮设置约 22px 圆角、12px 到 16px 横向内边距，图标约 32px 圆形，文字用系统无衬线体。
- **柔和投影**: 阴影可用 0 12px 32px rgba(0,0,0,0.12)，配合 1px 半透明描边，让浮层轻但不飘。

## Best Used For / 适用场景

- AI 助手输入后的快捷操作
- 搜索框联想功能
- 任务或日程创建流程

## Pitfalls to Avoid / 避坑提醒

- 芯片太多导致横向滚动找不到选项
- 模糊和阴影过重让界面显脏

## Practice Exercise / 动手练习

把自己产品里的一个输入框改成指令卡，加三个横向快捷查询芯片，并做出 280ms 依次淡入。

---

Credits belong to [@ZaydenSaaSgtfs](https://x.com/ZaydenSaaSgtfs/status/2079507994124108250). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
