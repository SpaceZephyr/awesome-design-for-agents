---
id: "dacd743aa92c4ed1"
title: "Soundré Card Loader"
category: "Web"
category_zh: "网页"
creator: "@usernametiago"
source_url: "https://x.com/usernametiago/status/2023450184550601118"
poster: "https://media.spacedesign.art/media/dacd743aa92c4ed1.jpg"
video: "https://media.spacedesign.art/media/dacd743aa92c4ed1.mp4"
card_url: "https://spacedesign.art/card/inspiration/dacd743aa92c4ed1"
tags: ["Skeleton loading", "Gaussian blur", "Breathing animation", "Translucent layer", "Low-saturation palette", "Spring easing", "Centered composition", "Frosted glass effect"]
tags_zh: ["骨架加载", "高斯模糊", "呼吸动画", "半透明层", "低饱和配色", "弹性缓动", "居中构图", "毛玻璃质感"]
---

# Soundré Card Loader

> **Category**: Web (网页) · **Creator**: [@usernametiago](https://x.com/usernametiago) · [Original Post](https://x.com/usernametiago/status/2023450184550601118) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/dacd743aa92c4ed1)

<p><a href="https://spacedesign.art/card/inspiration/dacd743aa92c4ed1"><img src="https://media.spacedesign.art/media/dacd743aa92c4ed1.jpg" alt="Soundré Card Loader" width="720" /></a></p>

**Tags**: `Skeleton loading` `Gaussian blur` `Breathing animation` `Translucent layer` `Low-saturation palette` `Spring easing` `Centered composition` `Frosted glass effect`
**标签**: `骨架加载` `高斯模糊` `呼吸动画` `半透明层` `低饱和配色` `弹性缓动` `居中构图` `毛玻璃质感`

## Overview / 设计概览

极简音频卡片加载动效，用柔和色块与模糊呼吸感传递等待中的高级感

## Prompt for AI Agents (English)

```text
Create a minimal web audio card loader. Inside a light gray 16:9 page, place a pure white canvas with a small translucent card centered, around 120 by 90 pixels, with 16 to 24 pixel rounded corners and a soft shadow. Use subtle ivory, blush pink, and pale blue gradient shapes inside the card, blurred by 12 to 20 pixels. Animate a looping fade in and out with a slight scale movement over 2.5 seconds using ease-in-out. Keep the mood quiet, airy, and premium.
```

## Agent 复刻提示词（中文）

```text
制作一个极简 Web 音频卡片加载动画。16:9 浅灰页面中放置纯白画布，中心有一张约 120×90px 的半透明小卡片，带 16px 到 24px 圆角和柔和阴影。卡片内使用淡米白、浅粉、淡蓝渐变块，边缘做 12px 到 20px 高斯模糊。动画循环淡入淡出，轻微缩放，时长 2.5 秒，ease-in-out，整体安静、轻盈、高级。
```

## Design Highlights / 设计亮点

- **极致留白构图**: 浅灰外框包裹纯白画布，加载卡片居中，边距充足，视觉焦点集中且安静
- **柔和渐变层次**: 小卡片内含米白、淡粉、浅蓝低饱和色块，边界朦胧，形成轻盈的玻璃质感
- **克制色彩体系**: 背景约为 #E8E8E8 与 #FFFFFF，点缀色饱和度低，整体干净通透不刺眼
- **呼吸式加载节奏**: 推测卡片有缓慢淡入、轻微缩放与模糊变化，节奏舒缓，弱化等待焦虑

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `Skeleton loading` | 骨架加载 | 内容没加载完前，先用柔和占位块提示结构 |
| `Gaussian blur` | 高斯模糊 | 把颜色边缘柔化，制造朦胧扩散效果 |
| `Breathing animation` | 呼吸动画 | 元素缓慢明暗或缩放循环，像呼吸一样 |
| `Translucent layer` | 半透明层 | 带透明度的颜色层，可以透出底层内容 |
| `Low-saturation palette` | 低饱和配色 | 颜色灰度更高，视觉柔和，不刺眼 |
| `Spring easing` | 弹性缓动 | 让运动带轻微加速和回弹，更自然 |
| `Centered composition` | 居中构图 | 核心元素放在画面中心，注意力更集中 |
| `Frosted glass effect` | 毛玻璃质感 | 半透明加模糊，看起来像磨砂玻璃 |

## Techniques / 实现手法

- **CSS 模糊与半透明**: 用 opacity 配合 filter: blur(8px 到 20px) 过渡，制作色块柔化和浮现效果
- **CSS 关键帧动画**: 用 @keyframes 控制 opacity、transform、filter，时长约 2s 到 3s，使用 ease-in-out 循环
- **弹性缓动**: 卡片出现时可加 scale(0.96 到 1)，配合 cubic-bezier 缓动，形成轻柔回弹
- **居中弹性布局**: 页面使用 flex 居中，外层灰色容器与内层白色画布按 16:9 比例搭建

## Best Used For / 适用场景

- 音乐卡片内容加载
- 音频播放器初始化
- 高端品牌官网等待页

## Pitfalls to Avoid / 避坑提醒

- 颜色饱和度过高会破坏安静感
- 动画太快或闪烁明显会显得廉价

## Practice Exercise / 动手练习

给自己产品的加载页做一个居中卡片，只用灰白和两个浅色渐变，加 2.5 秒呼吸淡入淡出。

---

Credits belong to [@usernametiago](https://x.com/usernametiago/status/2023450184550601118). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
