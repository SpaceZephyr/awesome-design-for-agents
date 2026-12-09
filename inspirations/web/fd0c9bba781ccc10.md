---
id: "fd0c9bba781ccc10"
title: "Parrot Language App Site"
category: "Web"
category_zh: "网页"
creator: "@Studiyoco"
source_url: "https://x.com/Studiyoco/status/2078496834755178961"
poster: "https://media.spacedesign.art/media/fd0c9bba781ccc10.jpg"
video: "https://media.spacedesign.art/media/fd0c9bba781ccc10.mp4"
card_url: "https://spacedesign.art/card/inspiration/fd0c9bba781ccc10"
tags: ["frosted glass", "centered hero section", "highlight pill", "visual hierarchy", "radial gradient", "pill button", "whitespace", "fade-in-up animation"]
tags_zh: ["磨砂玻璃", "居中首屏", "高亮标签", "视觉层级", "径向渐变", "胶囊按钮", "留白", "淡入上移动画"]
---

# Parrot Language App Site

> **Category**: Web (网页) · **Creator**: [@Studiyoco](https://x.com/Studiyoco) · [Original Post](https://x.com/Studiyoco/status/2078496834755178961) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/fd0c9bba781ccc10)

<p><a href="https://spacedesign.art/card/inspiration/fd0c9bba781ccc10"><img src="https://media.spacedesign.art/media/fd0c9bba781ccc10.jpg" alt="Parrot Language App Site" width="720" /></a></p>

**Tags**: `frosted glass` `centered hero section` `highlight pill` `visual hierarchy` `radial gradient` `pill button` `whitespace` `fade-in-up animation`
**标签**: `磨砂玻璃` `居中首屏` `高亮标签` `视觉层级` `径向渐变` `胶囊按钮` `留白` `淡入上移动画`

## Overview / 设计概览

语言学习 App 极简落地页，用橙色高亮词制造记忆点。

## Prompt for AI Agents (English)

```text
Create a responsive hero landing page for a language learning app. Use a floating white frosted-glass top navigation with a colorful parrot logo on the left, Features, Use cases, Alternatives, and Grammar in the center, and a blue rounded Get the App button on the right. Center all hero content. Show three circular avatars with “Trusted by over 440k+ learners”, then a large bold black headline “Learn Spanish by scrolling smarter”, with “Spanish” inside an orange rounded highlight block using bold white text. Add a short gray description and two black App Store and Google Play buttons side by side. Use a soft radial gradient from white to pale ice blue, generous whitespace, and subtle fade-in-up entrance animations.
```

## Agent 复刻提示词（中文）

```text
制作一个语言学习 App 的首屏落地页，桌面端和移动端都居中适配。顶部是悬浮白色磨砂导航，左侧彩色鹦鹉 Logo，中间 Features、Use cases、Alternatives、Grammar，右侧蓝色圆角 Get the App 按钮。Hero 内容垂直居中，先用三个圆形头像和 Trusted by over 440k+ learners，再放超大黑色粗体标题 Learn Spanish by scrolling smarter，其中 Spanish 放在橙色圆角高亮块内，白色粗字。下方灰色短说明，底部并排放黑色 App Store 和 Google Play 下载按钮。背景为白色到极浅冰蓝的柔和径向渐变，大量留白，入场时元素轻微上移并淡入。
```

## Design Highlights / 设计亮点

- **强聚焦居中构图**: 导航、信任背书、标题、说明和按钮沿中轴排列，页面留白很大，视线自然落到主标题。
- **橙色高亮标签**: Spanish 使用橙色圆角底块和白色粗字，底块圆角约 16px，和黑色标题形成明确层级。
- **轻量导航质感**: 顶部导航为白色半透明浮层，圆角约 16px，带轻微阴影；主按钮为蓝色胶囊，识别度高。
- **克制的冷色背景**: 背景从白色过渡到极浅蓝灰色，明度高、饱和度低，衬托黑色文字和橙色关键词。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `frosted glass` | 磨砂玻璃 | 半透明白底加背景模糊的面板效果。 |
| `centered hero section` | 居中首屏 | 核心内容放在页面首屏中央。 |
| `highlight pill` | 高亮标签 | 用圆角色块包住关键词来强调。 |
| `visual hierarchy` | 视觉层级 | 通过大小、颜色、间距区分主次。 |
| `radial gradient` | 径向渐变 | 颜色从一个中心向四周柔和过渡。 |
| `pill button` | 胶囊按钮 | 圆角半径接近高度一半的按钮。 |
| `whitespace` | 留白 | 元素之间故意保留的空白区域。 |
| `fade-in-up animation` | 淡入上移动画 | 元素从下方轻微移动并逐渐显示。 |

## Techniques / 实现手法

- **CSS backdrop-filter**: 顶部浮层可用 rgba(255,255,255,.75) 加 backdrop-filter: blur(20px)，再配轻阴影模拟磨砂感。
- **径向渐变背景**: body 使用 radial-gradient，从 #ffffff 过渡到大致 #eef7fb，渐变范围拉大，避免明显边界。
- **响应式居中布局**: Hero 区用 flex 垂直水平居中，文本最大宽度约 560px；移动端缩小标题和按钮间距。
- **入场位移动画**: 元素可用 opacity 0 到 1、translateY(12px) 到 0，时长 500ms，cubic-bezier(.2,.8,.2,1) 逐级延迟。

## Best Used For / 适用场景

- App 下载落地页首屏
- 新产品发布官网
- 移动端应用推广广告页

## Pitfalls to Avoid / 避坑提醒

- 高亮色用得过多导致重点消失
- 背景渐变过重影响文字可读性

## Practice Exercise / 动手练习

把自己产品的核心卖点改成一句标题，只给其中一个关键词加 16px 圆角高亮块，再配两个下载按钮和居中布局。

---

Credits belong to [@Studiyoco](https://x.com/Studiyoco/status/2078496834755178961). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
