---
id: "827b2ddfdadcf172"
title: "A Highlighter Marker"
category: "Motion"
category_zh: "动效"
creator: "@msllrs"
source_url: "https://x.com/msllrs/status/2089341415536922890"
poster: "https://media.spacedesign.art/media/827b2ddfdadcf172.jpg"
video: "https://media.spacedesign.art/media/827b2ddfdadcf172.mp4"
card_url: "https://spacedesign.art/card/inspiration/827b2ddfdadcf172"
tags: ["Floating toolbar", "Pill shape", "Line icon", "Rounded line cap", "Visual spacing", "Soft shadow", "Backdrop blur", "Microinteraction"]
tags_zh: ["悬浮工具栏", "胶囊形状", "线性图标", "圆头线帽", "视觉间距", "柔和投影", "背景模糊", "微交互"]
---

# A Highlighter Marker

> **Category**: Motion (动效) · **Creator**: [@msllrs](https://x.com/msllrs) · [Original Post](https://x.com/msllrs/status/2089341415536922890) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/827b2ddfdadcf172)

<p><a href="https://spacedesign.art/card/inspiration/827b2ddfdadcf172"><img src="https://media.spacedesign.art/media/827b2ddfdadcf172.jpg" alt="A Highlighter Marker" width="720" /></a></p>

**Tags**: `Floating toolbar` `Pill shape` `Line icon` `Rounded line cap` `Visual spacing` `Soft shadow` `Backdrop blur` `Microinteraction`
**标签**: `悬浮工具栏` `胶囊形状` `线性图标` `圆头线帽` `视觉间距` `柔和投影` `背景模糊` `微交互`

## Overview / 设计概览

悬浮黑色胶囊工具栏，极简线性图标在浅画布上形成精致层次

## Prompt for AI Agents (English)

```text
Design a floating toolbar for a screen recording or annotation tool, placed near the bottom-left of a light canvas. Use a black pill-shaped bar with evenly spaced 28px line SVG icons, gray rounded strokes, a circular record icon, a thin vertical divider, then cursor, shape, marker, dimension, and close-window icons. Add a subtle dark gradient, soft shadow, and slight edge highlight for a minimal polished look.
```

## Agent 复刻提示词（中文）

```text
设计一个屏幕录制或标注工具的悬浮工具栏，放在浅色画布左下角，黑色全圆角胶囊条，内部横向均匀排列 7 个 28px 线性 SVG 图标，灰色圆头描边。第一项是圆形录制图标，后面用一条细竖线分隔，接着是光标、形状、画笔、尺寸、关闭窗口图标。工具栏有细腻深色渐变、柔和投影和轻微边缘高光，整体简洁、精致、留白充足。
```

## Design Highlights / 设计亮点

- **悬浮胶囊容器**: 工具栏为全圆角长条，高度约 64px，黑色微渐变填充，距左侧和底部留白充足，像浮在画布上。
- **统一线性图标**: 图标使用中等描边、圆头线帽，视觉尺寸控制在 28px 左右，灰度统一，识别性和秩序感强。
- **克制的分隔**: 首项后加入 1px 竖向分隔线，把录制状态和编辑工具轻微分组，间距保持一致，不打断横向节奏。
- **柔和投影质感**: 黑色工具栏底部有轻微灰色投影，边缘带细微高光，配合粉色窗口边框，层级清晰但不厚重。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `Floating toolbar` | 悬浮工具栏 | 独立浮在内容上方的操作条。 |
| `Pill shape` | 胶囊形状 | 两端为半圆的全圆角矩形。 |
| `Line icon` | 线性图标 | 主要用线条勾勒的简洁图标。 |
| `Rounded line cap` | 圆头线帽 | 线条端点呈圆形，视觉更柔和。 |
| `Visual spacing` | 视觉间距 | 按图标观感调整后的均匀距离。 |
| `Soft shadow` | 柔和投影 | 模糊半径较大、颜色较浅的阴影。 |
| `Backdrop blur` | 背景模糊 | 让浮层下方内容变虚的效果。 |
| `Microinteraction` | 微交互 | 点击、悬停时的小型动态反馈。 |

## Techniques / 实现手法

- **CSS 胶囊布局**: 用 flex 横向排列图标，gap 约 28px，padding 约 16px 24px，border-radius 设为高度的一半。
- **线性 SVG 图标**: 图标使用 stroke 描边，stroke-width 约 2，linecap 和 linejoin 设为 round，填充透明。
- **渐变与阴影**: 背景可用 #1f1f1f 到 #111 的纵向渐变，box-shadow 使用 0 12px 30px rgba(0,0,0,.18)。
- **微动效反馈**: 图标 hover 时可在 160ms 内提亮到 #aaa，按下时 scale(.94)，使用 ease-out 保持轻快。

## Best Used For / 适用场景

- 屏幕录制标注工具
- 在线白板编辑模式
- 截图后的快捷操作面板

## Pitfalls to Avoid / 避坑提醒

- 图标风格混用导致工具栏杂乱
- 投影过重让浮层显得廉价
- 可点击区域小于 44px

## Practice Exercise / 动手练习

为自己产品选 6 个常用操作，画一套 28px 圆头线性图标，放进全圆角黑色悬浮条，并统一 24px 间距。

---

Credits belong to [@msllrs](https://x.com/msllrs/status/2089341415536922890). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
