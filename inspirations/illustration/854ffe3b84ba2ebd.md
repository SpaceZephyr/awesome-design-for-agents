---
id: "854ffe3b84ba2ebd"
title: "Creative Coding Loop"
category: "Illustration"
category_zh: "插画"
creator: "@okazz_"
source_url: "https://x.com/okazz_/status/2129171905802613037"
poster: "https://media.spacedesign.art/media/854ffe3b84ba2ebd.jpg"
video: "https://media.spacedesign.art/media/854ffe3b84ba2ebd.mp4"
card_url: "https://spacedesign.art/card/inspiration/854ffe3b84ba2ebd"
tags: ["Creative coding", "Seamless loop", "Black frame", "Motion trail", "Sinusoidal motion", "Low opacity", "Generative art", "Frame-by-frame animation"]
tags_zh: ["创意编程", "无缝循环", "黑场", "残影", "正弦运动", "低透明度", "生成艺术", "帧动画"]
---

# Creative Coding Loop

> **Category**: Illustration (插画) · **Creator**: [@okazz_](https://x.com/okazz_) · [Original Post](https://x.com/okazz_/status/2129171905802613037) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/854ffe3b84ba2ebd)

<p><a href="https://spacedesign.art/card/inspiration/854ffe3b84ba2ebd"><img src="https://media.spacedesign.art/media/854ffe3b84ba2ebd.jpg" alt="Creative Coding Loop" width="720" /></a></p>

**Tags**: `Creative coding` `Seamless loop` `Black frame` `Motion trail` `Sinusoidal motion` `Low opacity` `Generative art` `Frame-by-frame animation`
**标签**: `创意编程` `无缝循环` `黑场` `残影` `正弦运动` `低透明度` `生成艺术` `帧动画`

## Overview / 设计概览

纯黑画面呈现创意编程循环封面，极简留白带来强烈悬念。

## Prompt for AI Agents (English)

```text
Create a creative coding loop animation cover in a 16:9 pure black background, starting as a minimal fully black frame. Thin white lines then fade in with very low opacity, moving slowly along sine and circular trajectories with subtle motion trails. Make it loop seamlessly every 3.5 seconds. Keep the motion slow, restrained and futuristic, with no text or icons, suitable for a web intro or generative art showcase.
```

## Agent 复刻提示词（中文）

```text
制作一张创意编程循环动画封面，16:9 纯黑背景，初始画面保持极简全黑。随后白色细线以极低透明度淡入，沿正弦和圆周轨迹缓慢运动，带轻微残影，3.5秒无缝循环。动效缓慢、克制、有未来感，无文字、无图标，适合网页开场和生成艺术展示。
```

## Design Highlights / 设计亮点

- **极致黑场**: 全幅纯黑，没有可见图形、文字和色彩，靠空画面制造等待感与神秘感。
- **呼吸式时间感**: 适合在黑场中加入极慢淡入淡出，周期约3到4秒，让静止画面有循环生命感。
- **无干扰构图**: 视觉重心完全留给后续运动元素，封面帧不抢内容，适合动效视频开场。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `Creative coding` | 创意编程 | 用程序代码生成图形和动画。 |
| `Seamless loop` | 无缝循环 | 结尾能自然接回开头的动画。 |
| `Black frame` | 黑场 | 画面暂时只有纯黑，常用于开场。 |
| `Motion trail` | 残影 | 物体移动后留下渐隐轨迹。 |
| `Sinusoidal motion` | 正弦运动 | 用正弦函数控制平滑往返运动。 |
| `Low opacity` | 低透明度 | 让颜色很淡，层次更细腻。 |
| `Generative art` | 生成艺术 | 由算法规则生成的视觉作品。 |
| `Frame-by-frame animation` | 帧动画 | 连续刷新画面形成运动效果。 |

## Techniques / 实现手法

- **Canvas 循环动画**: 用 requestAnimationFrame 驱动，时间取模形成无缝循环，建议周期3到4秒。
- **低透明度叠加**: 黑底上用 rgba(255,255,255,0.04) 缓慢绘制轨迹，配合 globalCompositeOperation 产生残影。
- **正弦运动**: 位置由 sin、cos 与时间参数计算，加入轻微相位差，可生成平滑循环轨迹。

## Best Used For / 适用场景

- 产品官网开场动画
- 艺术展览数字大屏
- 加载页或等待页

## Pitfalls to Avoid / 避坑提醒

- 元素过多会破坏极简悬念
- 循环首尾不统一会有跳变

## Practice Exercise / 动手练习

给网页加载页做3.5秒黑底白线循环，只用sin函数控制位置，并加10%透明度残影。

---

Credits belong to [@okazz_](https://x.com/okazz_/status/2129171905802613037). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
