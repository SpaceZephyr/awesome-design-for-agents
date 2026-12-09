---
id: "d99c19b0de1fe9bb"
title: "Dotted Wordmark Studies"
category: "Branding"
category_zh: "品牌"
creator: "@driceroland"
source_url: "https://x.com/driceroland/status/2067673814121562424"
poster: "https://media.spacedesign.art/media/d99c19b0de1fe9bb.jpg"
video: "https://media.spacedesign.art/media/d99c19b0de1fe9bb.mp4"
card_url: "https://spacedesign.art/card/inspiration/d99c19b0de1fe9bb"
tags: ["dotted wordmark", "shape interpolation", "uniform grid", "outlined ring", "staggered animation", "negative space", "keyframe", "opacity"]
tags_zh: ["点阵字标", "形态插值", "等距网格", "描边圆环", "错峰动画", "负空间", "关键帧", "不透明度"]
---

# Dotted Wordmark Studies

> **Category**: Branding (品牌) · **Creator**: [@driceroland](https://x.com/driceroland) · [Original Post](https://x.com/driceroland/status/2067673814121562424) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/d99c19b0de1fe9bb)

<p><a href="https://spacedesign.art/card/inspiration/d99c19b0de1fe9bb"><img src="https://media.spacedesign.art/media/d99c19b0de1fe9bb.jpg" alt="Dotted Wordmark Studies" width="720" /></a></p>

**Tags**: `dotted wordmark` `shape interpolation` `uniform grid` `outlined ring` `staggered animation` `negative space` `keyframe` `opacity`
**标签**: `点阵字标` `形态插值` `等距网格` `描边圆环` `错峰动画` `负空间` `关键帧` `不透明度`

## Overview / 设计概览

用点阵四步演变成字样，外圈逐步消失，极简又有生成感

## Prompt for AI Agents (English)

```text
Create a minimalist black-and-white animated dotted wordmark study. On a pure white background, show four states in one horizontal row. First, many solid black dots are wrapped in thin black outlined circles and heavily overlap. In the second state, fewer circles remain and the dots form two vertical columns with a W shape in the middle. In the third state, the circles shrink further. In the final state, only evenly sized solid black dots remain. Place every dot on a uniform grid with consistent spacing, thin linear strokes, no shadows, and no gradients. Build a looping 1.5 second morph animation where circle radius and opacity fade out smoothly with ease-in-out, using slight staggered delays across columns.
```

## Agent 复刻提示词（中文）

```text
生成一个极简黑白动态点阵字标研究。纯白背景，中央横向排列四个状态：第一状态是大量黑色实心点，外面套细黑圆环并大量重叠；第二状态圆环减少，点组成两侧竖列和中间 W 形；第三状态圆环继续缩小；第四状态只保留等大的黑色圆点。所有点放在统一网格，点距一致，线性细描边，无阴影无渐变。做成约1.5秒循环 morph 动画，圆环半径和透明度平滑消失，ease-in-out，各列轻微错峰。
```

## Design Highlights / 设计亮点

- **四阶段递进**: 同一组点从密集重叠，到露出波浪结构，再到圆环缩小，最后只剩黑点，信息逐步提纯。
- **网格构成**: 所有元素放在统一点阵中，点距和大小一致，靠纵向五列与中间波浪组成可识别字形。
- **黑白克制**: 纯白背景配黑色实心点与细描边圆环，没有阴影和颜色，靠密度差异制造层次。
- **负空间成字**: 重点不画外轮廓，而让点的高低变化形成中间的 V 形和 W 形节奏，识别依赖点位关系。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `dotted wordmark` | 点阵字标 | 用圆点排列组成品牌名称或字形。 |
| `shape interpolation` | 形态插值 | 让图形在两个状态之间自动平滑过渡。 |
| `uniform grid` | 等距网格 | 元素按固定横向和纵向间距排列。 |
| `outlined ring` | 描边圆环 | 只有边线、内部透明的圆形辅助图形。 |
| `staggered animation` | 错峰动画 | 多个元素按很短的时间差依次运动。 |
| `negative space` | 负空间 | 利用元素之间的空白帮助识别形状。 |
| `keyframe` | 关键帧 | 预先规定动画在特定时间点的状态。 |
| `opacity` | 不透明度 | 控制图形从完全可见到透明的程度。 |

## Techniques / 实现手法

- **SVG 圆点动画**: 每个节点用 circle 表示，统一半径、描边粗细和坐标；关键帧控制 r、stroke-width、opacity。
- **形态插值**: 在四个关键状态间补间，圆环半径从大约包住相邻点逐步缩到 0，黑点保持原位。
- **错峰时间轴**: 让各列延迟约 0.05 到 0.15 秒依次变化，总时长控制在约 1.2 到 1.8 秒，使用 ease-in-out。
- **等距点阵布局**: 先建立固定间距网格，横向约四到五列，纵向约五个层级，再按字样路径决定哪些点显示。

## Best Used For / 适用场景

- 品牌启动页的 Logo 动画
- 设计工作室案例封面
- 科技产品加载与引导动画

## Pitfalls to Avoid / 避坑提醒

- 圆点大小和间距不统一会显得松散
- 圆环消失速度差太大容易破坏字形

## Practice Exercise / 动手练习

用自己品牌首字母，在画布里铺 5 列点阵，做重叠、成字、缩圈、纯点四个状态。

---

Credits belong to [@driceroland](https://x.com/driceroland/status/2067673814121562424). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
