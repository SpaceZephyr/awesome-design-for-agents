---
id: "004a4aa4b6fe5bac"
title: "Generative Effect Skill"
category: "Product"
category_zh: "产品"
creator: "@Jakubantalik"
source_url: "https://x.com/Jakubantalik/status/2128523405078970790"
poster: "https://media.spacedesign.art/media/004a4aa4b6fe5bac.jpg"
video: "https://media.spacedesign.art/media/004a4aa4b6fe5bac.mp4"
card_url: "https://spacedesign.art/card/inspiration/004a4aa4b6fe5bac"
tags: ["Generative UI", "Auto Layout", "Rounded card", "Engineering annotation", "Dashed bounding box", "Staggered animation", "Soft shadow", "Componentization"]
tags_zh: ["生成式界面", "自动布局", "圆角卡片", "工程标注", "虚线选框", "错峰动画", "柔和阴影", "组件化"]
---

# Generative Effect Skill

> **Category**: Product (产品) · **Creator**: [@Jakubantalik](https://x.com/Jakubantalik) · [Original Post](https://x.com/Jakubantalik/status/2128523405078970790) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/004a4aa4b6fe5bac)

<p><a href="https://spacedesign.art/card/inspiration/004a4aa4b6fe5bac"><img src="https://media.spacedesign.art/media/004a4aa4b6fe5bac.jpg" alt="Generative Effect Skill" width="720" /></a></p>

**Tags**: `Generative UI` `Auto Layout` `Rounded card` `Engineering annotation` `Dashed bounding box` `Staggered animation` `Soft shadow` `Componentization`
**标签**: `生成式界面` `自动布局` `圆角卡片` `工程标注` `虚线选框` `错峰动画` `柔和阴影` `组件化`

## Overview / 设计概览

用 AI 自动生成精致组件动效，灰白克制，工程标注感突出。

## Prompt for AI Agents (English)

```text
Create a minimal grayscale generative UI motion scene. Use a light gray background with a large black and gray title at the top. Show two floating white cards: a finance balance card on the left and an iMessage chat card on the right. Use 28px rounded corners, consistent 20px spacing, and soft shadows. Add a translucent dashed generation frame, dimensions, coordinates, and engineering annotations on the right. Components fade in and move up sequentially over 500ms with a light, restrained rhythm.
```

## Agent 复刻提示词（中文）

```text
制作一个灰白极简的生成式 UI 动效页面。浅灰背景，顶部放黑色与灰色大标题，画面中有两张白色悬浮卡片：左侧金融余额卡，右侧 iMessage 聊天卡。卡片使用 28px 圆角、统一 20px 间距、轻微阴影。右侧显示半透明虚线生成框、尺寸坐标和工程标注。组件按顺序淡入、轻微上移，时长 500ms，节奏轻快克制。
```

## Design Highlights / 设计亮点

- **灰白极简层级**: 背景接近 #f7f7f7，卡片纯白，文字以黑、中灰、浅灰分层，信息干净。
- **悬浮卡片构图**: 两张大圆角卡片错落摆放，阴影很轻，配右侧虚线生成框，突出组件生成过程。
- **真实组件细节**: 金融卡含余额、涨幅、柱状图和分段控件；短信卡还原气泡、头像、输入框。
- **工程标注美学**: 尺寸、坐标、Frame、Tracking 等细线标注穿插画面，形成设计转代码的专业感。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `Generative UI` | 生成式界面 | 由规则或 AI 自动生成界面元素。 |
| `Auto Layout` | 自动布局 | 元素按规则自动排列和适配。 |
| `Rounded card` | 圆角卡片 | 带大圆角的独立内容容器。 |
| `Engineering annotation` | 工程标注 | 标出尺寸、坐标和组件信息。 |
| `Dashed bounding box` | 虚线选框 | 用虚线表示对象边界和范围。 |
| `Staggered animation` | 错峰动画 | 多个元素按微小延迟依次运动。 |
| `Soft shadow` | 柔和阴影 | 低透明度、大范围扩散的阴影。 |
| `Componentization` | 组件化 | 把界面拆成可复用的模块。 |

## Techniques / 实现手法

- **Figma 组件与自动布局**: 卡片推测使用 Auto Layout，内边距约 20 至 28px，圆角约 24 至 32px，元素间距统一。
- **CSS 毛玻璃与阴影**: 卡片可用 background:#fff、border-radius:28px、box-shadow:0 12px 40px rgba(0,0,0,.06)。
- **生成式动效**: 虚线框可用 400 至 700ms 缩放淡入，stagger 间隔约 60ms，缓动推测为 ease-out。
- **SVG 标注系统**: 虚线框、控制点和尺寸文字用 SVG 绘制，描边约 1px，透明度约 30% 至 50%。

## Best Used For / 适用场景

- AI 设计工具的生成过程展示
- 组件库官网的功能介绍
- 设计到代码工作流演示

## Pitfalls to Avoid / 避坑提醒

- 阴影过重会破坏轻量科技感
- 标注太多会干扰主要组件
- 动效过长会显得拖沓

## Practice Exercise / 动手练习

选自己产品里的一张卡片，重做 28px 圆角、轻阴影和统一间距，再加 500ms 错峰淡入。

---

Credits belong to [@Jakubantalik](https://x.com/Jakubantalik/status/2128523405078970790). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
