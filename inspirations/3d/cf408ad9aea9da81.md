---
id: "cf408ad9aea9da81"
title: "Voxel Basketball Half-Court"
category: "3D"
category_zh: "3D"
creator: "@zzzzshawn"
source_url: "https://x.com/zzzzshawn/status/2111546123546661289"
poster: "https://media.spacedesign.art/media/cf408ad9aea9da81.jpg"
video: "https://media.spacedesign.art/media/cf408ad9aea9da81.mp4"
card_url: "https://spacedesign.art/card/inspiration/cf408ad9aea9da81"
tags: ["Voxel", "Isometric view", "Pixel art", "Orthographic camera", "Hard shadow", "Directional light", "Miniature scene", "Low poly"]
tags_zh: ["体素", "等距视角", "像素风", "正交相机", "硬阴影", "方向光", "微缩场景", "低多边形"]
---

# Voxel Basketball Half-Court

> **Category**: 3D (3D) · **Creator**: [@zzzzshawn](https://x.com/zzzzshawn) · [Original Post](https://x.com/zzzzshawn/status/2111546123546661289) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/cf408ad9aea9da81)

<p><a href="https://spacedesign.art/card/inspiration/cf408ad9aea9da81"><img src="https://media.spacedesign.art/media/cf408ad9aea9da81.jpg" alt="Voxel Basketball Half-Court" width="720" /></a></p>

**Tags**: `Voxel` `Isometric view` `Pixel art` `Orthographic camera` `Hard shadow` `Directional light` `Miniature scene` `Low poly`
**标签**: `体素` `等距视角` `像素风` `正交相机` `硬阴影` `方向光` `微缩场景` `低多边形`

## Overview / 设计概览

像素体素风的街头半场，迷你球员和硬光影把日常打球场景做成微缩模型。

## Prompt for AI Agents (English)

```text
Create an isometric voxel street basketball half-court, with a diamond-shaped dark gray asphalt surface, white court lines, a teal painted key, green pixel grass and brown dirt edges around it. Place a red-and-white backboard, tall black pole, hoop, and small orange ball on the right. Add three tiny blocky players on the court, a wooden bench and a blue crate nearby. Use a pure white background, visible pixel grains, strong directional sunlight and sharp dark long shadows, making it look like a miniature retro 3D game scene with a subtle rotating view.
```

## Agent 复刻提示词（中文）

```text
制作一个等距视角的体素街头篮球半场，菱形深灰沥青场地，白色标线，蓝绿色三秒区，四周绿色像素草地和棕色土边。右侧放红白篮板、黑色高柱、篮筐、橙色小球，场中有三名迷你方块球员，旁边有木长椅和蓝色箱子。纯白背景，像素颗粒明显，使用强方向光和锐利深色长投影，整体像复古 3D 游戏微缩模型，可轻微旋转展示。
```

## Design Highlights / 设计亮点

- **等距微缩构图**: 45 度等距视角看完整半场，场地放画面中心，篮板落在右上，信息集中且像桌面模型。
- **克制球场配色**: 深灰沥青配白线，蓝绿色禁区提亮，草绿包边，红白条篮板只做小面积视觉焦点。
- **方块体素质感**: 人物、长椅、篮架都由小方块组成，边缘保留明显像素颗粒，复古游戏感统一。
- **硬朗投影**: 人物和柱子投下方向一致的深色长影，阴影边缘锐利，强化阳光照射和空间高度。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `Voxel` | 体素 | 把三维物体看成一个个小立方体。 |
| `Isometric view` | 等距视角 | 斜四十五度看物体，没有近大远小。 |
| `Pixel art` | 像素风 | 保留明显小方块和锯齿的画面风格。 |
| `Orthographic camera` | 正交相机 | 不产生透视变形的三维相机。 |
| `Hard shadow` | 硬阴影 | 边缘清楚、没有模糊过渡的影子。 |
| `Directional light` | 方向光 | 模拟太阳，光线方向统一的光源。 |
| `Miniature scene` | 微缩场景 | 把真实空间缩成桌面大小的模型。 |
| `Low poly` | 低多边形 | 用很少的几何面塑造物体。 |

## Techniques / 实现手法

- **MagicaVoxel 体素建模**: 用方块搭建球场、人物和道具，采用等距相机导出，网格尺寸大致控制在几十个体素。
- **等距正交相机**: Three.js 中使用 OrthographicCamera，位置大致沿 x、y、z 等比偏移，避免近大远小。
- **像素化渲染**: 降低渲染分辨率后放大，或使用像素风后处理，保留锯齿颗粒，关闭平滑插值。
- **方向光硬阴影**: 使用低角度 Directional Light，阴影贴图不开软阴影，颜色偏深蓝黑，形成长条投影。

## Best Used For / 适用场景

- 运动类小游戏的加载页
- 社区活动的主题空状态
- 篮球场预约功能的入口卡片

## Pitfalls to Avoid / 避坑提醒

- 元素过多会丢掉微缩模型的清爽感
- 阴影方向不一致会让空间关系变乱

## Practice Exercise / 动手练习

为自己产品选一个高频场景，用方块体素画一个等距小插图，限定四种主色，并给主体加一条方向统一的硬投影。

---

Credits belong to [@zzzzshawn](https://x.com/zzzzshawn/status/2111546123546661289). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
