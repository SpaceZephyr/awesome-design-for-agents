---
id: "be9ee760c8fa02ea"
title: "Paper's Series A Motion"
category: "Branding"
category_zh: "品牌"
creator: "@stephenhaney"
source_url: "https://x.com/stephenhaney/status/2080322390878486903"
poster: "https://media.spacedesign.art/media/be9ee760c8fa02ea.jpg"
video: "https://media.spacedesign.art/media/be9ee760c8fa02ea.mp4"
card_url: "https://spacedesign.art/card/inspiration/be9ee760c8fa02ea"
tags: ["halftone", "layered transparency", "editorial typography", "visual hierarchy", "staggered entrance", "annotation line", "grayscale treatment", "grid system"]
tags_zh: ["半调网点", "分层透明", "编辑式排版", "视觉层级", "错峰入场", "标注线", "灰阶处理", "网格系统"]
---

# Paper's Series A Motion

> **Category**: Branding (品牌) · **Creator**: [@stephenhaney](https://x.com/stephenhaney) · [Original Post](https://x.com/stephenhaney/status/2080322390878486903) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/be9ee760c8fa02ea)

<p><a href="https://spacedesign.art/card/inspiration/be9ee760c8fa02ea"><img src="https://media.spacedesign.art/media/be9ee760c8fa02ea.jpg" alt="Paper's Series A Motion" width="720" /></a></p>

**Tags**: `halftone` `layered transparency` `editorial typography` `visual hierarchy` `staggered entrance` `annotation line` `grayscale treatment` `grid system`
**标签**: `半调网点` `分层透明` `编辑式排版` `视觉层级` `错峰入场` `标注线` `灰阶处理` `网格系统`

## Overview / 设计概览

融资公告动态品牌封面，用超大排版、半透明图层和点阵质感营造编辑级庆祝感。

## Prompt for AI Agents (English)

```text
Create a motion visual for a startup Series A funding announcement. Use a light gray-white grid background, an oversized sans-serif headline “Series A”, and a translucent “$34M” layered across the composition. Place a black-and-white team celebration photo in the center. Add multiple translucent white panels, subtle blue-gray borders, halftone dot grain, and large faint abstract typographic watermarks. Scatter small colorful name labels connected by thin lines and dots. Animate panels fading in with slight staggered movement, while halftone texture gradually appears. Keep the look clean, editorial, restrained, and celebratory.
```

## Agent 复刻提示词（中文）

```text
制作一张科技创业公司 Series A 融资公告动态视觉。浅灰白网格底，超大无衬线标题 Series A 和半透明 $34M 叠在画面中，中心放一张黑白团队庆祝照片。加入多层半透明白色面板、极淡蓝灰边线、半调网点颗粒和灰色抽象大图水印。散布彩色小标签，圆点连接线标注成员姓名。动效上让面板错峰淡入并轻微位移，网点逐渐显现，整体干净、编辑感、克制但有庆祝氛围。
```

## Design Highlights / 设计亮点

- **超大字体层级**: Series A 占据画面上方约三分之一，深浅灰字重形成主视觉，金额文字半透明退到后层。
- **透明版面拼贴**: 多块白色半透明面板按网格叠加，边线很淡，保留团队照片、文字和纹理，层次复杂但不乱。
- **黑白照片统一调性**: 团队照转灰阶并混入半调颗粒，人物情绪热烈，画面仍与浅灰白品牌底保持克制一致。
- **彩色姓名标签**: 小面积高饱和标签连接圆点和名字，分散在画面各处，像评审标注，提供导航和活泼焦点。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `halftone` | 半调网点 | 用黑点大小或密度模拟灰度的印刷纹理。 |
| `layered transparency` | 分层透明 | 多层半透明内容叠加，制造纵深和秩序。 |
| `editorial typography` | 编辑式排版 | 像杂志封面一样用大标题和网格组织信息。 |
| `visual hierarchy` | 视觉层级 | 通过大小、颜色、透明度决定先看什么。 |
| `staggered entrance` | 错峰入场 | 元素按先后顺序依次出现，节奏更顺滑。 |
| `annotation line` | 标注线 | 用细线、圆点和标签指出画面中的对象。 |
| `grayscale treatment` | 灰阶处理 | 把彩色照片转成黑白，统一整体色调。 |
| `grid system` | 网格系统 | 用不可见或淡色行列约束元素位置。 |

## Techniques / 实现手法

- **CSS 分层透明网格**: 大致用 background-image 做浅灰线性网格，面板用 rgba(255,255,255,.55) 和 1px 蓝灰边框叠加。
- **半调网点遮罩**: 可用 SVG feImage 或点阵 PNG 做 mask，让照片边缘和文字局部出现由黑点密度构成的颗粒。
- **动效时间轴**: 推测各面板错峰 80 至 150ms 淡入，透明度 0 到 60%，搭配 20 至 40px 位移和 cubic-bezier 缓动。
- **定位标注组件**: 圆点用 6 至 8px 圆形，连接线约 1px，标签圆角 2 至 4px，内边距 4px 8px，字体 10 至 12px。

## Best Used For / 适用场景

- 融资或里程碑公告页
- 品牌发布会主视觉
- 团队年度回顾封面

## Pitfalls to Avoid / 避坑提醒

- 透明层过多导致文字对比不足
- 彩色标签太多，抢走主标题焦点

## Practice Exercise / 动手练习

选一张团队照转黑白，放大标题到屏宽三分之一，再做三个半透明白色信息层和五个彩色姓名标注。

---

Credits belong to [@stephenhaney](https://x.com/stephenhaney/status/2080322390878486903). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
