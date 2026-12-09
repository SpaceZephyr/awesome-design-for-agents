---
id: "bfd6ed9fe20f4fe0"
title: "Flipping Coin Hovers"
category: "Motion"
category_zh: "动效"
creator: "@njesenberger"
source_url: "https://x.com/njesenberger/status/2076704256992977368"
poster: "https://media.spacedesign.art/media/bfd6ed9fe20f4fe0.jpg"
video: "https://media.spacedesign.art/media/bfd6ed9fe20f4fe0.mp4"
card_url: "https://spacedesign.art/card/inspiration/bfd6ed9fe20f4fe0"
tags: ["3D transform", "rotateY flip", "perspective", "hover state", "pill button", "soft shadow", "brand accent color", "gradient background"]
tags_zh: ["三维变换", "Y轴翻转", "透视距离", "悬浮状态", "胶囊按钮", "柔和阴影", "品牌强调色", "渐变背景"]
---

# Flipping Coin Hovers

> **Category**: Motion (动效) · **Creator**: [@njesenberger](https://x.com/njesenberger) · [Original Post](https://x.com/njesenberger/status/2076704256992977368) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/bfd6ed9fe20f4fe0)

<p><a href="https://spacedesign.art/card/inspiration/bfd6ed9fe20f4fe0"><img src="https://media.spacedesign.art/media/bfd6ed9fe20f4fe0.jpg" alt="Flipping Coin Hovers" width="720" /></a></p>

**Tags**: `3D transform` `rotateY flip` `perspective` `hover state` `pill button` `soft shadow` `brand accent color` `gradient background`
**标签**: `三维变换` `Y轴翻转` `透视距离` `悬浮状态` `胶囊按钮` `柔和阴影` `品牌强调色` `渐变背景`

## Overview / 设计概览

双币悬浮翻转的稳定币着陆页，用轻动效讲清两种代币关系。

## Prompt for AI Agents (English)

```text
Create a Web3 stablecoin landing hero with a soft mint-green to white gradient background and fully centered content. Place a green line icon with GHO + sGHO at the top, followed by a large headline Stable and saving, with the word and in bright green italic, and a dark gray sans-serif subtitle. Add two pill buttons: a bright green primary button with white text and a pale translucent green secondary button. Below, place two circular 3D coins side by side, one green-purple gradient and one pure green, with soft shadows. On hover, each coin gently rises, flips around the Y axis, and changes shadow over 600ms with smooth easing.
```

## Agent 复刻提示词（中文）

```text
制作一个 Web3 稳定币着陆页首屏，浅薄荷绿到白色的柔和渐变背景，所有内容居中。顶部是绿色线性图标加 GHO + sGHO；下方大标题 Stable and saving，其中 and 使用亮绿色斜体；副标题用深灰无衬线字。放两个胶囊按钮，主按钮亮绿白字，次按钮淡绿透明。底部并排放两枚 3D 圆形代币，绿紫渐变和纯绿各一枚，带柔和投影。鼠标悬停时代币轻微上浮、绕 Y 轴翻转并改变阴影，时长 600ms，缓动顺滑。
```

## Design Highlights / 设计亮点

- **居中聚焦构图**: 标志、标题、按钮、双币沿中轴排列，留白充足，视线自然从上到下落到代币。
- **品牌绿统一色彩**: 背景为极浅薄荷绿渐变，主按钮用高饱和亮绿，标题中 and 使用绿色斜体强调。
- **双币关系清晰**: 两枚圆形代币并排，一枚带紫绿渐变，一枚纯绿，底部有柔和投影，像可翻转实体币。
- **克制的悬浮反馈**: 悬停时轻微上浮并翻转，配合阴影变化，节奏轻快，能提示 sGHO 与 GHO 的联动。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `3D transform` | 三维变换 | 让元素能在空间中旋转、位移和缩放。 |
| `rotateY flip` | Y轴翻转 | 元素像硬币一样左右翻面。 |
| `perspective` | 透视距离 | 控制 3D 效果离观看者的远近。 |
| `hover state` | 悬浮状态 | 鼠标移到元素上时出现的交互反馈。 |
| `pill button` | 胶囊按钮 | 圆角等于高度一半的长圆按钮。 |
| `soft shadow` | 柔和阴影 | 偏移小、模糊大、颜色淡的投影。 |
| `brand accent color` | 品牌强调色 | 用高识别度颜色突出重点内容。 |
| `gradient background` | 渐变背景 | 颜色从一种色调平滑过渡到另一种。 |

## Techniques / 实现手法

- **CSS 3D Transform**: 容器设 perspective: 1000px，代币用 rotateY 做 180 度翻转，translateY 控制约 8 到 16px 上浮。
- **CSS 过渡与阴影**: transition 大致 500 到 700ms，缓动用 cubic-bezier(.2,.8,.2,1)，hover 时加深并下移 box-shadow。
- **径向渐变与背景模糊**: 币面使用 radial-gradient 和 linear-gradient 模拟高光，背后投影可加 12 到 24px blur。

## Best Used For / 适用场景

- 加密产品首页代币入口
- 金融资产卡片交互
- 双产品功能联动介绍

## Pitfalls to Avoid / 避坑提醒

- 翻转角度过大导致眩晕
- 按钮和代币同时抢视觉焦点

## Practice Exercise / 动手练习

把自己产品的两个核心功能做成两张圆形卡片，加入 600ms 悬停上浮和 Y 轴翻面，正反面各放一句价值说明。

---

Credits belong to [@njesenberger](https://x.com/njesenberger/status/2076704256992977368). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
