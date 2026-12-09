---
id: "6b80bccb0b0e35bf"
title: "Line Length Explainer"
category: "Motion"
category_zh: "动效"
creator: "@joshpuckett"
source_url: "https://x.com/joshpuckett/status/2067990665582293034"
poster: "https://media.spacedesign.art/media/6b80bccb0b0e35bf.jpg"
video: "https://media.spacedesign.art/media/6b80bccb0b0e35bf.mp4"
card_url: "https://spacedesign.art/card/inspiration/6b80bccb0b0e35bf"
tags: ["Measure", "Line height", "Leading", "ch unit", "Recommended range", "Dotted grid", "Drag handle", "Serif typeface"]
tags_zh: ["行宽", "行高", "行距", "字符单位", "推荐区间", "点阵网格", "拖拽手柄", "衬线字体"]
---

# Line Length Explainer

> **Category**: Motion (动效) · **Creator**: [@joshpuckett](https://x.com/joshpuckett) · [Original Post](https://x.com/joshpuckett/status/2067990665582293034) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/6b80bccb0b0e35bf)

<p><a href="https://spacedesign.art/card/inspiration/6b80bccb0b0e35bf"><img src="https://media.spacedesign.art/media/6b80bccb0b0e35bf.jpg" alt="Line Length Explainer" width="720" /></a></p>

**Tags**: `Measure` `Line height` `Leading` `ch unit` `Recommended range` `Dotted grid` `Drag handle` `Serif typeface`
**标签**: `行宽` `行高` `行距` `字符单位` `推荐区间` `点阵网格` `拖拽手柄` `衬线字体`

## Overview / 设计概览

用可拖拽坐标图，讲清行宽越大所需行高越高。

## Prompt for AI Agents (English)

```text
Create a minimalist typography explainer webpage. Use a white background with three left-aligned lines of dark near-black serif copy at the top, about 65 characters wide. Below, center a rounded white coordinate card. The X axis is MEASURE, ranging from 30CH to 58CH, and the Y axis is LINE HEIGHT, ranging from 1.15 to 1.85. Add a light gray dotted grid and a translucent mint-green diagonal recommended band from lower-left to upper-right. Place a green circular draggable handle in the center of the band with a pointer cursor on hover. Dragging updates sample text measure and line height in sync, with restrained motion under 200ms.
```

## Agent 复刻提示词（中文）

```text
制作一个极简排版教学网页。白底，顶部放三行深灰近黑色衬线英文说明文字，左对齐，约65字符宽。下方居中放一个圆角白底坐标卡片，横轴为 MEASURE，范围30CH到58CH，纵轴为 LINE HEIGHT，范围1.15到1.85。背景是浅灰点阵，中央有一条从左下到右上的半透明薄荷绿推荐区间，区间中放绿色圆形拖拽手柄，悬停显示手形光标。拖动圆点时同步改变示例文字的行宽和行高，动效克制，200ms 内完成。
```

## Design Highlights / 设计亮点

- **概念图形化**: 把行宽和行高变成横纵轴，绿色斜向区间直观看出二者正相关，降低排版规则理解成本。
- **克制配色**: 白底配浅灰文字与网格点，仅用淡薄荷绿表示推荐范围，绿色圆点提示可操作位置。
- **论文式开场**: 顶部使用衬线字体，左对齐排三行，宽度约 65 字符，行距舒展，形成安静阅读节奏。
- **强交互暗示**: 绿色圆点位于色带中心，叠加手形光标，明确告诉用户可拖动，并用数值即时反馈。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `Measure` | 行宽 | 一行文字从左到右的长度。 |
| `Line height` | 行高 | 一行文字占据的垂直高度。 |
| `Leading` | 行距 | 相邻文字行之间的垂直空隙。 |
| `ch unit` | 字符单位 | 大约按数字0宽度计算的排版单位。 |
| `Recommended range` | 推荐区间 | 视觉上表示较合适数值范围的区域。 |
| `Dotted grid` | 点阵网格 | 用小点组成的低干扰参考网格。 |
| `Drag handle` | 拖拽手柄 | 用户按住并移动来改变数值的控件。 |
| `Serif typeface` | 衬线字体 | 笔画末端带装饰细节的字体。 |

## Techniques / 实现手法

- **SVG 坐标图**: 用 SVG 画点阵、坐标轴文字、半透明绿色 polygon 色带和圆形手柄，整体放在约 24px 圆角卡片中。
- **指针拖动交互**: 监听 pointermove，将指针位置换算为横轴 30 到 58ch、纵轴 1.15 到 1.85，并限制圆点在推荐带附近。
- **轻量缓动动效**: 拖动时数值跟手更新，松手后手柄可用约 180ms ease-out 轻微吸附到推荐区间中心。

## Best Used For / 适用场景

- 设计系统排版规范教学
- 富文本编辑器参数调节
- 官网或博客可读性说明

## Pitfalls to Avoid / 避坑提醒

- 绿色区域过深，盖过坐标文字
- 拖动反馈延迟，用户难理解因果

## Practice Exercise / 动手练习

给产品正文做一个30、45、58ch三档宽度演示，分别配1.3、1.5、1.7行高，观察可读性。

---

Credits belong to [@joshpuckett](https://x.com/joshpuckett/status/2067990665582293034). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
