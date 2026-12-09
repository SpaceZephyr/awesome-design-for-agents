---
id: "df9adb68ae532ac5"
title: "Pixel Stamp Card Maker"
category: "Motion"
category_zh: "动效"
creator: "@jakubkrehel"
source_url: "https://x.com/jakubkrehel/status/2066548112416440643"
poster: "https://media.spacedesign.art/media/df9adb68ae532ac5.jpg"
video: "https://media.spacedesign.art/media/df9adb68ae532ac5.mp4"
card_url: "https://spacedesign.art/card/inspiration/df9adb68ae532ac5"
tags: ["pixel grid", "stamp perforation", "pill button", "color swatch picker", "grid gap", "microinteraction", "state toggle", "serialization"]
tags_zh: ["像素网格", "邮票齿孔", "胶囊按钮", "颜色选择器", "网格间隙", "微交互", "状态切换", "序列化"]
---

# Pixel Stamp Card Maker

> **Category**: Motion (动效) · **Creator**: [@jakubkrehel](https://x.com/jakubkrehel) · [Original Post](https://x.com/jakubkrehel/status/2066548112416440643) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/df9adb68ae532ac5)

<p><a href="https://spacedesign.art/card/inspiration/df9adb68ae532ac5"><img src="https://media.spacedesign.art/media/df9adb68ae532ac5.jpg" alt="Pixel Stamp Card Maker" width="720" /></a></p>

**Tags**: `pixel grid` `stamp perforation` `pill button` `color swatch picker` `grid gap` `microinteraction` `state toggle` `serialization`
**标签**: `像素网格` `邮票齿孔` `胶囊按钮` `颜色选择器` `网格间隙` `微交互` `状态切换` `序列化`

## Overview / 设计概览

用像素网格生成个人印章卡，色彩鲜明、交互轻快乐趣强

## Prompt for AI Agents (English)

```text
Design a pixel stamp card maker on a light background. At the top, place two small icon buttons and a row of saturated circular color swatches. Add a name input below. The main element is a bright blue stamp card with a pale blue border and white semicircle perforations. Show interfaces.dev and a serial number at the top, a clickable 10 by 10 pixel grid in the middle using dark blue and white cells to form an avatar, and the member name plus join date below. At the bottom use three pill buttons: Clear, Randomize, and a black Save button. Add subtle scale and color transitions on cell clicks.
```

## Agent 复刻提示词（中文）

```text
设计一个像素印章卡制作器，浅色背景。顶部有两个小图标按钮和一排高饱和圆形颜色选择器；中间是姓名输入框。主体为亮蓝色邮票卡片，外圈浅蓝并带白色半圆齿孔，卡内上方写 interfaces.dev 和编号，中间是 10 乘 10 可点击像素网格，深蓝格与白色格组成头像，下方显示姓名和入会时间。底部放 Clear、Randomize、Save 三个圆角胶囊按钮，Save 为黑色。点击格子有轻微缩放和颜色过渡。
```

## Design Highlights / 设计亮点

- **邮票式卡片**: 蓝色主卡外有浅蓝边和一圈白色半圆齿孔，模拟邮票边界，主体圆角小、识别度高。
- **像素头像构图**: 10 乘 10 网格居中，深蓝格为背景、白色格形成头像轮廓，格子间距均匀，秩序感强。
- **高饱和色板**: 顶部横向排列青蓝、深蓝、玫红、紫、绿、橙、黑色圆点，选中色用白色空心环标出。
- **清晰操作层级**: 底部三个胶囊按钮，Save 用纯黑强调，Clear 和 Randomize 用白底弱一级。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `pixel grid` | 像素网格 | 用很多小方格拼出图案的编辑区域。 |
| `stamp perforation` | 邮票齿孔 | 邮票边缘一圈半圆缺口的装饰效果。 |
| `pill button` | 胶囊按钮 | 两端完全圆角、外形像胶囊的按钮。 |
| `color swatch picker` | 颜色选择器 | 用彩色圆点让用户直接选颜色。 |
| `grid gap` | 网格间隙 | 网格中相邻格子之间的固定距离。 |
| `microinteraction` | 微交互 | 点击或悬停时出现的小型反馈动画。 |
| `state toggle` | 状态切换 | 点击后在两种状态之间来回改变。 |
| `serialization` | 序列化 | 把界面数据整理成可保存的文本格式。 |

## Techniques / 实现手法

- **CSS Grid 像素网格**: 用 grid-template-columns: repeat(10,1fr) 建 100 个方格，gap 约 8px，点击切换填充状态。
- **CSS radial-gradient 齿孔**: 在外框四周重复排列白色圆形遮罩，或用伪元素生成半圆，形成邮票撕边效果。
- **状态切换微动画**: 格子点击时 scale 从 0.8 到 1，时长约 120ms，配 ease-out，颜色用 transition 过渡。
- **前端数据导出**: 把 100 个格子的颜色存成二维数组，Randomize 随机写入，Save 可序列化为 JSON 或图片。

## Best Used For / 适用场景

- 会员数字身份卡制作
- 社区个性化头像生成
- 活动签到和纪念卡

## Pitfalls to Avoid / 避坑提醒

- 格子太小会导致手机难点击
- 颜色过多会削弱卡片主次
- 齿孔过密会让边缘显得脏乱

## Practice Exercise / 动手练习

做一个 8 乘 8 方格，点击切换品牌色和白色，随机生成三款简单头像，并加上统一卡片标题。

---

Credits belong to [@jakubkrehel](https://x.com/jakubkrehel/status/2066548112416440643). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
