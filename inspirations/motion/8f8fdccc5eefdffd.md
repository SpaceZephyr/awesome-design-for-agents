---
id: "8f8fdccc5eefdffd"
title: "Generative Motion Study"
category: "Motion"
category_zh: "动效"
creator: "@okazz_"
source_url: "https://x.com/okazz_/status/2126276514299916525"
poster: "https://media.spacedesign.art/media/8f8fdccc5eefdffd.jpg"
video: "https://media.spacedesign.art/media/8f8fdccc5eefdffd.mp4"
card_url: "https://spacedesign.art/card/inspiration/8f8fdccc5eefdffd"
tags: ["generative design", "grid system", "point lattice", "motion path", "seeded random", "visual encoding", "negative space", "polyline connection"]
tags_zh: ["生成式设计", "网格系统", "点阵", "运动轨迹", "种子随机", "视觉编码", "负空间", "折线连接"]
---

# Generative Motion Study

> **Category**: Motion (动效) · **Creator**: [@okazz_](https://x.com/okazz_) · [Original Post](https://x.com/okazz_/status/2126276514299916525) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/8f8fdccc5eefdffd)

<p><a href="https://spacedesign.art/card/inspiration/8f8fdccc5eefdffd"><img src="https://media.spacedesign.art/media/8f8fdccc5eefdffd.jpg" alt="Generative Motion Study" width="720" /></a></p>

**Tags**: `generative design` `grid system` `point lattice` `motion path` `seeded random` `visual encoding` `negative space` `polyline connection`
**标签**: `生成式设计` `网格系统` `点阵` `运动轨迹` `种子随机` `视觉编码` `负空间` `折线连接`

## Overview / 设计概览

用网格上的点、圆点、方块生成抽象运动轨迹，黑白秩序里有随机变化。

## Prompt for AI Agents (English)

```text
Create a black-and-white abstract generative motion study. Use a light gray-white background with an evenly spaced dashed grid, placing tiny hollow circles at every intersection. Distribute solid black circles, hollow squares, and 45-degree rotated squares on grid points, with a few black circles containing white squares. Connect selected nodes and squares with 1px black polylines to show motion paths. Keep it minimal, rational, procedural, evenly dense, with generous negative space and no text or shadows.
```

## Agent 复刻提示词（中文）

```text
生成一张黑白抽象运动研究图。浅灰白背景，绘制等距虚线方格，每个交叉点放极小空心圆。在网格交点上随机分布纯黑实心圆、空心正方形、旋转45度方块，少量黑圆中心嵌入白色方块。用1px黑色折线连接若干节点和方块，表现运动轨迹。整体极简、理性、程序化，元素密度均匀，保留大量留白，不要文字和阴影。
```

## Design Highlights / 设计亮点

- **统一网格骨架**: 所有元素吸附在等距点阵和虚线方格上，间距一致，复杂画面仍然稳定有序。
- **基础图形编码**: 只用黑圆、空心方、旋转方、小圆点和连线表达状态，黑白对比强，识别成本低。
- **轨迹制造动势**: 折线穿过节点，连接部分方块和圆点，形成类似棋子运动路径的抽象叙事。
- **随机中的平衡**: 元素位置看似随机，但密度均匀、大小层级少，局部聚集成团，整体不显拥挤。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `generative design` | 生成式设计 | 用规则和随机算法自动产生图形。 |
| `grid system` | 网格系统 | 用等距横竖线组织元素位置。 |
| `point lattice` | 点阵 | 由规则排列的小点组成的坐标骨架。 |
| `motion path` | 运动轨迹 | 记录对象从一处移动到另一处的路线。 |
| `seeded random` | 种子随机 | 固定随机种子，让每次生成结果一致。 |
| `visual encoding` | 视觉编码 | 用形状、颜色和位置表达不同数据状态。 |
| `negative space` | 负空间 | 画面中刻意保留的空白区域。 |
| `polyline connection` | 折线连接 | 用多段直线把多个节点依次连起来。 |

## Techniques / 实现手法

- **Canvas 网格系统**: 建立约 16 列、18 行的坐标矩阵，每个元素的 x、y 都取网格交点，线宽约 1 到 2。
- **程序化随机生成**: 用 seeded random 控制圆点、方块和连线的位置、旋转角度，保证每次结果可复现。
- **路径状态机**: 让对象按上下左右和斜向规则移动，记录历史节点，再用细黑线连接起点与当前点。
- **逐帧运动重绘**: 每帧更新少量对象状态，使用 requestAnimationFrame 重绘，节奏保持均匀，不做强烈缓动。

## Best Used For / 适用场景

- 数据可视化开场动画
- 创意编程作品集页面
- 科技品牌动态背景
- 复杂系统状态监控演示

## Pitfalls to Avoid / 避坑提醒

- 元素过多导致网格和轨迹看不清
- 使用彩色或阴影破坏极简黑白关系
- 对象不贴网格，画面会显得松散

## Practice Exercise / 动手练习

选一个业务流程，画出8乘8网格，把关键状态放成圆点，用折线连接一次完整操作路径，再给异常节点加白方块。

---

Credits belong to [@okazz_](https://x.com/okazz_/status/2126276514299916525). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
