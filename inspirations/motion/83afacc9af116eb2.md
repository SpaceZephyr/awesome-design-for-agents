---
id: "83afacc9af116eb2"
title: "Framer 3.0 Promo Film"
category: "Motion"
category_zh: "动效"
creator: "@framer"
source_url: "https://x.com/framer/status/2066939366568804508"
poster: "https://media.spacedesign.art/media/83afacc9af116eb2.jpg"
video: "https://media.spacedesign.art/media/83afacc9af116eb2.mp4"
card_url: "https://spacedesign.art/card/inspiration/83afacc9af116eb2"
tags: ["Negative space", "Additive blending", "Outer glow", "Gaussian blur", "Radial gradient", "Path stroke animation", "Volumetric light", "Dark field"]
tags_zh: ["负空间", "加色混合", "外发光", "高斯模糊", "径向渐变", "路径描边动画", "体积光", "暗场"]
---

# Framer 3.0 Promo Film

> **Category**: Motion (动效) · **Creator**: [@framer](https://x.com/framer) · [Original Post](https://x.com/framer/status/2066939366568804508) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/83afacc9af116eb2)

<p><a href="https://spacedesign.art/card/inspiration/83afacc9af116eb2"><img src="https://media.spacedesign.art/media/83afacc9af116eb2.jpg" alt="Framer 3.0 Promo Film" width="720" /></a></p>

**Tags**: `Negative space` `Additive blending` `Outer glow` `Gaussian blur` `Radial gradient` `Path stroke animation` `Volumetric light` `Dark field`
**标签**: `负空间` `加色混合` `外发光` `高斯模糊` `径向渐变` `路径描边动画` `体积光` `暗场`

## Overview / 设计概览

纯黑空间中的一道蓝色霓虹竖线，用极少元素做出高级科技悬念。

## Prompt for AI Agents (English)

```text
Create a 16:9 tech keynote opening visual on a pure black background. Place a thin vertical blue neon line near the center, rising from the bottom to about two-thirds of the frame, with a tiny hook bending right at the top. Use a bright white-blue core with multiple blue outer glows and a very subtle radial blue haze around the center. Minimal, futuristic, dark-room optical-fiber look, no text or icons. Animate it as a one-second bottom-to-top path reveal.
```

## Agent 复刻提示词（中文）

```text
生成一张 16:9 科技发布会开场视觉：纯黑背景，画面中央偏上有一条细长垂直蓝色霓虹光线，从下方延伸到约画面三分之二高度，顶端向右轻微弯折。线芯是亮白蓝，向外发出多层蓝色光晕，中心有很淡的蓝色径向雾光。极简、未来感、暗场、光纤、发光散射、无文字无图标，可做成从下向上 1 秒点亮的描边动画。
```

## Design Highlights / 设计亮点

- **极致负空间**: 光条位于画面中轴偏上，四周约八成区域留黑，视线被强行锁在发光点。
- **蓝色光晕层次**: 核心接近亮白蓝，向外过渡为纯蓝，再融进黑背景，大致有三到四层发光。
- **顶端弯折记忆点**: 竖线顶端有很短的向右小弯钩，像刚被点亮的光纤，形成微小动势。
- **暗场聚光氛围**: 背景不是死黑，中心有极淡蓝色雾光，模拟光在空气中散射的体积感。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `Negative space` | 负空间 | 画面里故意留出来的空白或暗部区域。 |
| `Additive blending` | 加色混合 | 让光和光叠加后越来越亮的混合方式。 |
| `Outer glow` | 外发光 | 在图形边缘外扩散的柔化亮光。 |
| `Gaussian blur` | 高斯模糊 | 把边缘均匀柔化，制造光晕或景深。 |
| `Radial gradient` | 径向渐变 | 颜色从中心向四周圆形扩散变化。 |
| `Path stroke animation` | 路径描边动画 | 让线条按路径方向逐渐出现的动画。 |
| `Volumetric light` | 体积光 | 看起来在空气或雾中有厚度的光。 |
| `Dark field` | 暗场 | 整体接近全黑，只突出少量发光主体。 |

## Techniques / 实现手法

- **加色发光**: 用 Additive 混合模式叠加蓝白线条，颜色取 #003CFF 到 #BFE0FF，光感更通透。
- **多层高斯模糊**: 复制同一竖线做三层外发光，模糊半径大致 4px、20px、80px，透明度依次降低。
- **路径描边动画**: 在 AE 或 CSS 中用路径描边，0.8 到 1.2 秒从下向上点亮，缓动用 ease-out。
- **暗部蓝雾**: 中心放置大幅径向渐变，蓝色透明度约 8% 到 15%，边缘回到纯黑。

## Best Used For / 适用场景

- 新品发布会开场动画
- 科技产品官网首屏背景
- 加载页或等待页动效

## Pitfalls to Avoid / 避坑提醒

- 蓝色铺太满，画面会失去神秘感
- 光晕半径过小，容易像普通描边

## Practice Exercise / 动手练习

给产品加载页做一条 2px 蓝色竖线，配三层模糊光晕，再做 1 秒向上点亮动画。

---

Credits belong to [@framer](https://x.com/framer/status/2066939366568804508). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
