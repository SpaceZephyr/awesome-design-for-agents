---
id: "93bd7b07bbcb6fd8"
title: "GPU Jelly Slider"
category: "Motion"
category_zh: "动效"
creator: "@reczko_konrad"
source_url: "https://x.com/reczko_konrad/status/1985296691331809574"
poster: "https://media.spacedesign.art/media/93bd7b07bbcb6fd8.jpg"
video: "https://media.spacedesign.art/media/93bd7b07bbcb6fd8.mp4"
card_url: "https://spacedesign.art/card/inspiration/93bd7b07bbcb6fd8"
tags: ["jelly animation", "capsule track", "frosted glass", "inner shadow", "outer glow", "spring easing", "liquid fill", "gradient progress bar"]
tags_zh: ["果冻动效", "胶囊轨道", "毛玻璃", "内阴影", "外发光", "弹簧缓动", "液态填充", "渐变进度条"]
---

# GPU Jelly Slider

> **Category**: Motion (动效) · **Creator**: [@reczko_konrad](https://x.com/reczko_konrad) · [Original Post](https://x.com/reczko_konrad/status/1985296691331809574) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/93bd7b07bbcb6fd8)

<p><a href="https://spacedesign.art/card/inspiration/93bd7b07bbcb6fd8"><img src="https://media.spacedesign.art/media/93bd7b07bbcb6fd8.jpg" alt="GPU Jelly Slider" width="720" /></a></p>

**Tags**: `jelly animation` `capsule track` `frosted glass` `inner shadow` `outer glow` `spring easing` `liquid fill` `gradient progress bar`
**标签**: `果冻动效` `胶囊轨道` `毛玻璃` `内阴影` `外发光` `弹簧缓动` `液态填充` `渐变进度条`

## Overview / 设计概览

果冻质感进度滑杆，半透明胶体内橙色液体灌满，柔和发光呈现 100%。

## Prompt for AI Agents (English)

```text
Create a horizontal GPU jelly slider centered on a matte light gray background. The capsule track has a translucent white shell, inner shadows, and background blur. The liquid inside gradients from dark gray-brown on the left to orange-red and warm yellow on the right, with a soft glow at the right end. Show the text 100% in a thin, dark brown sans-serif font. On drag, the liquid stretches and bounces like jelly, with warm light spilling from the edge.
```

## Agent 复刻提示词（中文）

```text
制作一个横向 GPU 果冻进度滑杆，放在浅灰哑光背景中央。胶囊轨道带浅白半透明外壳、内阴影和背景模糊，内部液体从左侧深灰棕渐变到右侧橙红、橙黄，右端有柔和外发光。显示细窄无衬线深褐色 100%。拖动时液体像果冻一样轻微拉伸回弹，末尾有暖光溢出。
```

## Design Highlights / 设计亮点

- **胶囊凹槽构图**: 横向胶囊占画面中部，留出大面积浅灰背景，视觉集中；右侧放 100%，信息简洁。
- **果冻胶体层次**: 外层是浅灰白透明壳，内部液体从深灰棕过渡到橙红，边缘有亮边和内阴影。
- **暖色端头发光**: 右端橙黄高光沿底部和圆弧外溢，投影带一点暖色，像液体在壳内发光。
- **克制的字体**: 100% 使用细窄无衬线字，深褐色压在橙色液体内，边距充足，不抢质感。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `jelly animation` | 果冻动效 | 元素被拉伸后再弹性回弹的动画效果 |
| `capsule track` | 胶囊轨道 | 两端为完整半圆的长条形控件轨道 |
| `frosted glass` | 毛玻璃 | 半透明并带背景模糊的表层质感 |
| `inner shadow` | 内阴影 | 画在元素内部边缘的阴影，用来做凹陷感 |
| `outer glow` | 外发光 | 颜色从物体边缘向外柔和扩散 |
| `spring easing` | 弹簧缓动 | 带惯性和回弹的动画速度曲线 |
| `liquid fill` | 液态填充 | 进度像液体一样充满容器的视觉表达 |
| `gradient progress bar` | 渐变进度条 | 用多色渐变表现进度变化的条形控件 |

## Techniques / 实现手法

- **CSS 渐变与内阴影**: 轨道用全圆角胶囊，内层加 linear-gradient，从 #333 到 #c94b12、#ff8a00，配合 inset shadow。
- **backdrop-filter 毛玻璃**: 外层壳可用约 20% 透明白背景，backdrop-filter: blur(20px 到 30px)，形成软胶体感。
- **果冻形变动画**: 拖动时液体用 scaleX 和 border-radius 轻微变形，时长 350ms 到 500ms，缓动取 spring。
- **外发光投影**: 右端用 box-shadow 和模糊伪元素，颜色取 rgba(255,138,0,.45)，模糊半径大致 24px。

## Best Used For / 适用场景

- 加载完成页
- 性能或电量展示
- 高级感设置面板

## Pitfalls to Avoid / 避坑提醒

- 发光过强导致廉价和刺眼
- 形变量过大影响控件可信度

## Practice Exercise / 动手练习

把普通音量滑杆改成胶囊轨道，加 100% 标签、橙色渐变、外发光，并设置 400ms 轻微回弹。

---

Credits belong to [@reczko_konrad](https://x.com/reczko_konrad/status/1985296691331809574). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
