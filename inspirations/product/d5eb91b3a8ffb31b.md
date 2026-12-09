---
id: "d5eb91b3a8ffb31b"
title: "Agent Cron Timeline Rows"
category: "Product"
category_zh: "产品"
creator: "@shedsgns"
source_url: "https://x.com/shedsgns/status/2123685558933168628"
poster: "https://media.spacedesign.art/media/d5eb91b3a8ffb31b.jpg"
video: "https://media.spacedesign.art/media/d5eb91b3a8ffb31b.mp4"
card_url: "https://spacedesign.art/card/inspiration/d5eb91b3a8ffb31b"
tags: ["Timeline", "Scheduled task", "Task row", "Toggle switch", "Current time indicator", "Status pill", "Frosted glass effect", "Soft shadow"]
tags_zh: ["时间轴", "定时任务", "任务行", "开关控件", "当前时间指示器", "状态浮层", "毛玻璃效果", "柔和投影"]
---

# Agent Cron Timeline Rows

> **Category**: Product (产品) · **Creator**: [@shedsgns](https://x.com/shedsgns) · [Original Post](https://x.com/shedsgns/status/2123685558933168628) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/d5eb91b3a8ffb31b)

<p><a href="https://spacedesign.art/card/inspiration/d5eb91b3a8ffb31b"><img src="https://media.spacedesign.art/media/d5eb91b3a8ffb31b.jpg" alt="Agent Cron Timeline Rows" width="720" /></a></p>

**Tags**: `Timeline` `Scheduled task` `Task row` `Toggle switch` `Current time indicator` `Status pill` `Frosted glass effect` `Soft shadow`
**标签**: `时间轴` `定时任务` `任务行` `开关控件` `当前时间指示器` `状态浮层` `毛玻璃效果` `柔和投影`

## Overview / 设计概览

把定时任务做成日历时间轴，轻量、清楚且有 Agent 在场感。

## Prompt for AI Agents (English)

```text
Design a light-mode desktop scheduled task timeline card. Show Today Thu, Nov 19 on top, with hour markers 00, 06, 13:30, 18, and 24. Create four task rows, each with a small colored icon, task name, schedule label, vertical event markers on a timeline, and an iOS-style switch on the right. Mark the current time 13:30 with a black vertical line. Show the next run and asset stats in a footer. Use a white card, light gray dividers, 16px radius, soft shadows, and a compact sans-serif typeface. Add a black Agent status pill at the bottom right with a blue, purple, and pink glow.
```

## Agent 复刻提示词（中文）

```text
设计一个浅色桌面端定时任务时间轴卡片。顶部显示 Today Thu, Nov 19，右侧是 00、06、13:30、18、24 小时刻度。下方四行任务，每行包含彩色小图标、任务名、频率说明、时间轴事件竖线和右侧 iOS 风格开关。用黑色竖线标记当前 13:30。底部展示下一次任务和资产信息。整体使用白色卡片、浅灰分割线、16px 圆角、柔和阴影、紧凑无衬线字体。右下角放黑色 Agent 状态浮层，带蓝紫粉色光晕。
```

## Design Highlights / 设计亮点

- **行内时间轴**: 每行左侧是任务，右侧用竖线表示执行时刻，网格对齐 00、06、18、24，扫一眼能懂频率。
- **低干扰信息层级**: 白底卡片配浅灰分割线，主标题近黑色，说明文字浅灰；开关靠右固定，视线路径稳定。
- **当前时刻定位**: 黑色竖线贯穿任务区，顶部用黑底白字胶囊标注 13:30，明确现在和下一次执行的关系。
- **Agent 状态提示**: 右下角黑色浮层带彩色光晕，蓝点表示在线，短文案说明正在监控，科技感克制。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `Timeline` | 时间轴 | 按时间顺序展示事件发生位置的轴线。 |
| `Scheduled task` | 定时任务 | 系统按设定时间自动执行的任务。 |
| `Task row` | 任务行 | 用一整行展示一个任务的信息和操作。 |
| `Toggle switch` | 开关控件 | 点一下就能开启或关闭功能的控件。 |
| `Current time indicator` | 当前时间指示器 | 用线条或标签标出现在所处的位置。 |
| `Status pill` | 状态浮层 | 悬浮在界面上，用短句显示系统状态。 |
| `Frosted glass effect` | 毛玻璃效果 | 半透明背景加模糊，形成轻盈质感。 |
| `Soft shadow` | 柔和投影 | 偏移小、模糊大的浅阴影，让卡片浮起。 |

## Techniques / 实现手法

- **CSS Grid 时间网格**: 卡片用 grid-template-columns 固定任务列和时间列，时间事件用百分比定位，细线约 2px。
- **Switch 开关组件**: 开启态用约 #69A8FF 蓝色，关闭态浅灰；圆角 999px，圆点带轻微阴影，切换约 200ms。
- **毛玻璃卡片**: 外层容器约 16px 圆角、浅灰边框和柔和投影；可叠加半透明白底与 backdrop-filter 模糊。
- **状态光晕**: Agent 浮层用深色圆角条，外层做蓝紫粉径向渐变，配合 blur 形成约 12px 的柔和发光。

## Best Used For / 适用场景

- 自动化任务监控面板
- Agent 工作日程设置
- 定时财务或运维操作管理

## Pitfalls to Avoid / 避坑提醒

- 时间标记过多导致网格拥挤
- 任务状态颜色太鲜艳影响阅读
- 开关和时间点缺少对齐关系

## Practice Exercise / 动手练习

选三个真实自动化任务，按左任务、右时间点画一版；标出当前时间，并为每个任务补充频率和开关。

---

Credits belong to [@shedsgns](https://x.com/shedsgns/status/2123685558933168628). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
