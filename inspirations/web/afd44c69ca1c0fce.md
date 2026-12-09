---
id: "afd44c69ca1c0fce"
title: "Reactor Shader Experiment"
category: "Web"
category_zh: "网页"
creator: "@mrblackstudio"
source_url: "https://x.com/mrblackstudio/status/2126810716103651454"
poster: "https://media.spacedesign.art/media/afd44c69ca1c0fce.jpg"
video: "https://media.spacedesign.art/media/afd44c69ca1c0fce.mp4"
card_url: "https://spacedesign.art/card/inspiration/afd44c69ca1c0fce"
tags: ["PBR material", "transmission", "Bloom post-processing", "emissive light", "environment reflection", "contact shadow", "rim light", "three-point lighting"]
tags_zh: ["物理材质", "透射", "辉光后处理", "自发光", "环境反射", "接触阴影", "轮廓光", "三点布光"]
---

# Reactor Shader Experiment

> **Category**: Web (网页) · **Creator**: [@mrblackstudio](https://x.com/mrblackstudio) · [Original Post](https://x.com/mrblackstudio/status/2126810716103651454) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/afd44c69ca1c0fce)

<p><a href="https://spacedesign.art/card/inspiration/afd44c69ca1c0fce"><img src="https://media.spacedesign.art/media/afd44c69ca1c0fce.jpg" alt="Reactor Shader Experiment" width="720" /></a></p>

**Tags**: `PBR material` `transmission` `Bloom post-processing` `emissive light` `environment reflection` `contact shadow` `rim light` `three-point lighting`
**标签**: `物理材质` `透射` `辉光后处理` `自发光` `环境反射` `接触阴影` `轮廓光` `三点布光`

## Overview / 设计概览

透明胶囊包裹炽热反应堆，冷暖对撞的高级科技感

## Prompt for AI Agents (English)

```text
Create a horizontally centered transparent capsule reactor on a dark teal-gray studio background with a glossy floor. The outer shell is thick rounded glass with sharp white rim highlights and subtle refractions. Inside, a metallic core has a glowing red-orange-yellow heated section on the left and cool gray metal on the right. Use Three.js realistic rendering, PBR materials, Bloom, soft contact shadows, and blurred red floor reflections, with a subtle pulsing energy animation.
```

## Agent 复刻提示词（中文）

```text
制作一个横向居中的透明胶囊反应堆，深青灰摄影棚背景和光滑地面。外层是厚玻璃，圆角胶囊，边缘有锐利白色高光和细微反射；中央金属内芯左侧为炽热红橙黄发光段，右侧为冷灰金属。使用 Three.js 写实渲染、PBR、Bloom、软接触阴影和模糊红色地面反光，加入轻微能量脉冲动画。
```

## Design Highlights / 设计亮点

- **中心对称构图**: 胶囊水平居中，内芯沿轴线对齐，视线立刻被红色发光段抓住，画面稳定有工程感。
- **冷暖色彩对撞**: 背景是低饱和深青灰，内芯用深红到亮黄渐变，红色更跳，整体克制不杂乱。
- **玻璃层次**: 外壳有多层高光线、深色边缘和反射，内芯隔着玻璃略柔化，明显感到厚度。
- **地面光影呼应**: 下方有一条深色接触阴影和橙红反光，反光做模糊衰减，物体像真实放在桌面上。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `PBR material` | 物理材质 | 按真实光照规则模拟金属、玻璃和塑料。 |
| `transmission` | 透射 | 控制光线穿过透明物体的程度。 |
| `Bloom post-processing` | 辉光后处理 | 让亮部向周围扩散出柔和光晕。 |
| `emissive light` | 自发光 | 材质自身发光，不依赖外部灯光。 |
| `environment reflection` | 环境反射 | 物体表面反射周围环境形成高光。 |
| `contact shadow` | 接触阴影 | 物体贴近地面处最深的小阴影。 |
| `rim light` | 轮廓光 | 沿物体边缘勾边，让主体脱离背景。 |
| `three-point lighting` | 三点布光 | 用主光、补光、轮廓光塑造立体感。 |

## Techniques / 实现手法

- **Three.js PBR 玻璃材质**: 用 MeshPhysicalMaterial，transmission 接近 1，roughness 约 0.05，ior 约 1.5，配合环境贴图出高光。
- **自发光内芯**: 红色部件用 emissive 材质，颜色从 #b80000 到 #ffd23a，配合 Bloom 后处理产生辉光。
- **反射地面**: 地面用低金属度、高粗糙度材质，加入模糊反射或反射探针，橙红光在下方渐变淡出。
- **三点布光**: 顶部大面积柔光勾出胶囊轮廓，两侧补窄条高光，内部红灯负责染色和发光焦点。

## Best Used For / 适用场景

- 科技产品首屏主视觉
- 能源或硬件加载动画
- 高端设备状态展示页

## Pitfalls to Avoid / 避坑提醒

- 玻璃透明度过高会丢掉厚度
- 红色过满容易显得廉价刺眼

## Practice Exercise / 动手练习

把产品中的空状态图标改成一枚小玻璃胶囊，只让状态核心发光，加入 2 秒呼吸辉光和柔和投影。

---

Credits belong to [@mrblackstudio](https://x.com/mrblackstudio/status/2126810716103651454). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
