---
id: "45cb6bf3be0adcd9"
title: "Wobbly Jelly Toggle"
category: "Motion"
category_zh: "动效"
creator: "@iwoplaza"
source_url: "https://x.com/iwoplaza/status/1988556641583714392"
poster: "https://media.spacedesign.art/media/45cb6bf3be0adcd9.jpg"
video: "https://media.spacedesign.art/media/45cb6bf3be0adcd9.mp4"
card_url: "https://spacedesign.art/card/inspiration/45cb6bf3be0adcd9"
tags: ["soft body animation", "spring easing", "skeuomorphism", "translucent material", "frosted glass", "inner shadow", "secondary motion", "vertex deformation"]
tags_zh: ["软体动画", "弹簧缓动", "拟物设计", "半透明材质", "磨砂玻璃", "内阴影", "次级动画", "顶点形变"]
---

# Wobbly Jelly Toggle

> **Category**: Motion (动效) · **Creator**: [@iwoplaza](https://x.com/iwoplaza) · [Original Post](https://x.com/iwoplaza/status/1988556641583714392) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/45cb6bf3be0adcd9)

<p><a href="https://spacedesign.art/card/inspiration/45cb6bf3be0adcd9"><img src="https://media.spacedesign.art/media/45cb6bf3be0adcd9.jpg" alt="Wobbly Jelly Toggle" width="720" /></a></p>

**Tags**: `soft body animation` `spring easing` `skeuomorphism` `translucent material` `frosted glass` `inner shadow` `secondary motion` `vertex deformation`
**标签**: `软体动画` `弹簧缓动` `拟物设计` `半透明材质` `磨砂玻璃` `内阴影` `次级动画` `顶点形变`

## Overview / 设计概览

半透明蓝色果冻拨杆，靠软弹形变和磨砂光影做出拟物开关。

## Prompt for AI Agents (English)

```text
Create a jelly-like toggle switch on a light gray background. The main knob is a rounded translucent blue thick square with internal blue gradients, a misty white highlight on top, edge refraction, and soft shadows. It connects to a capsule-shaped recessed track on the right with inner shadows. On click or drag, the jelly knob stretches, squashes, and wobbles like soft body material, then springs back into place with a bouncy easing. Keep the composition minimal and centered.
```

## Agent 复刻提示词（中文）

```text
制作一个浅灰背景上的果冻质感拨杆开关。主体为圆角厚方块，半透明蓝色，带内部深浅渐变、顶部白雾高光、边缘折射和柔软投影；右侧连接胶囊形凹槽轨道，轨道有内阴影。点击或拖动时，果冻块像软体一样拉伸、压扁、抖动，再用弹簧缓动回到槽位，节奏软弹，画面极简居中。
```

## Design Highlights / 设计亮点

- **居中低干扰构图**: 控件位于画面中心略偏上，周围留出大面积浅灰空间，视线集中在拨杆上。
- **果冻软体质感**: 主体像蓝色透明果冻，圆角厚块内部有深浅蓝渐变，边缘有高光和柔和阴影。
- **磨砂玻璃层次**: 顶部呈浅蓝白雾感，中部更透明，底部有深色投影，厚度靠多层渐变表现。
- **拟物化轨道**: 右侧细长槽孔内嵌灰色阴影和白色开口边，像在灰色面板上真实切出的滑杆。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `soft body animation` | 软体动画 | 物体像果冻一样挤压拉伸后回弹。 |
| `spring easing` | 弹簧缓动 | 用力度和阻尼模拟弹性运动。 |
| `skeuomorphism` | 拟物设计 | 模仿真实材质、光影和物理结构。 |
| `translucent material` | 半透明材质 | 光能穿过但看不清背后细节。 |
| `frosted glass` | 磨砂玻璃 | 带雾感和模糊的透明表面。 |
| `inner shadow` | 内阴影 | 在元素内部绘制阴影，表现凹陷。 |
| `secondary motion` | 次级动画 | 主体动完后，局部再延迟跟随运动。 |
| `vertex deformation` | 顶点形变 | 改变模型网格点位置来改变形状。 |

## Techniques / 实现手法

- **软体网格形变**: 可用 Rive、Spline 或 WebGL 网格实现，切换时顶点延迟跟随，产生 300 到 600ms 回弹。
- **弹簧动画**: 位移使用 spring，大致 stiffness 120、damping 14，配合 0.04 到 0.12 秒的次级延迟。
- **半透明材质**: 蓝色主体叠加线性渐变、内阴影、外发光；透明度大致 55% 到 80%，模糊半径约 12 到 24px。
- **CSS 拟物阴影**: 轨道用 inset box-shadow 做凹陷，底部投影用低透明蓝灰，模糊半径约 18 到 30px。

## Best Used For / 适用场景

- 设置页趣味开关
- 智能家居控制面板
- 移动端交互原型展示

## Pitfalls to Avoid / 避坑提醒

- 形变过大导致控件含义不清
- 阴影和透明层过多影响性能

## Practice Exercise / 动手练习

把产品里的一个开关改成圆角半透明样式，点击时加入 1.05 倍横向拉伸和 200ms 回弹。

---

Credits belong to [@iwoplaza](https://x.com/iwoplaza/status/1988556641583714392). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
