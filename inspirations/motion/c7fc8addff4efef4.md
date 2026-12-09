---
id: "c7fc8addff4efef4"
title: "Custom Design Obsession"
category: "Motion"
category_zh: "动效"
creator: "@basit_designs"
source_url: "https://x.com/basit_designs/status/2128056264123195584"
poster: "https://media.spacedesign.art/media/c7fc8addff4efef4.jpg"
video: "https://media.spacedesign.art/media/c7fc8addff4efef4.mp4"
card_url: "https://spacedesign.art/card/inspiration/c7fc8addff4efef4"
tags: ["Staggered animation", "Metallic finish", "Glassmorphism", "Environment reflection", "Visual focus", "Soft shadow", "Generous whitespace", "Sans-serif typeface"]
tags_zh: ["序列动画", "金属质感", "玻璃拟态", "环境反射", "视觉重心", "柔和阴影", "大留白", "无衬线字体"]
---

# Custom Design Obsession

> **Category**: Motion (动效) · **Creator**: [@basit_designs](https://x.com/basit_designs) · [Original Post](https://x.com/basit_designs/status/2128056264123195584) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/c7fc8addff4efef4)

<p><a href="https://spacedesign.art/card/inspiration/c7fc8addff4efef4"><img src="https://media.spacedesign.art/media/c7fc8addff4efef4.jpg" alt="Custom Design Obsession" width="720" /></a></p>

**Tags**: `Staggered animation` `Metallic finish` `Glassmorphism` `Environment reflection` `Visual focus` `Soft shadow` `Generous whitespace` `Sans-serif typeface`
**标签**: `序列动画` `金属质感` `玻璃拟态` `环境反射` `视觉重心` `柔和阴影` `大留白` `无衬线字体`

## Overview / 设计概览

自动化集成官网首屏，用流动金属阵列和悬浮通知营造高级科技感。

## Prompt for AI Agents (English)

```text
Create a SaaS automation landing page hero with a white background. On the left, place a small pill tag, large black headline, light gray supporting text, a purple primary button and a light gray secondary button. On the right, use Three.js to build a row of silver rounded metallic sheets expanding diagonally from upper left to lower right, with reflections, soft highlights and staggered entrance motion. Float three white rounded notification cards over the metal sheets, with light gray borders, soft shadows and tiny colored status labels. Keep the overall style minimal, premium and spacious using a modern sans-serif typeface and slow smooth animation.
```

## Agent 复刻提示词（中文）

```text
制作一个 SaaS 自动化平台官网首屏，白色背景，左侧放小型标签、黑色大标题、浅灰说明文字、紫色主按钮和浅灰次按钮；右侧用 Three.js 生成一排银灰色圆角金属薄片，从左上向右下曲线展开，带反射、柔和高光和序列入场动效。金属片上悬浮三张白底圆角通知卡片，浅灰边框、柔和阴影、细小彩色状态标签。整体极简、高级、大量留白，字体用现代无衬线体，动画缓慢流畅。
```

## Design Highlights / 设计亮点

- **对角动势构图**: 金属片从左上淡入到右下密集排列，画面有强方向感；标题在左，浮层卡片压在右侧，形成稳定视觉重心。
- **克制黑白配色**: 整体以纯白、黑字、银灰渐变为主，只保留紫色按钮和极淡彩色标签，重点清晰，科技感统一。
- **玻璃拟态浮层**: 通知卡片为白底、约 12px 圆角和浅灰描边，带轻微阴影，叠在金属片上，像真实软件弹窗。
- **大字排版层级**: 首屏大标题约 40 到 48px，正文约 10 到 12px，宽松行距，大留白让复杂 3D 背景不显乱。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `Staggered animation` | 序列动画 | 元素按先后延迟依次动起来。 |
| `Metallic finish` | 金属质感 | 模拟金属反射、高光和明暗变化。 |
| `Glassmorphism` | 玻璃拟态 | 半透明、模糊、细边框的卡片效果。 |
| `Environment reflection` | 环境反射 | 把周围光影映射到 3D 材质表面。 |
| `Visual focus` | 视觉重心 | 画面里最先吸引用户注意的位置。 |
| `Soft shadow` | 柔和阴影 | 扩散范围大、边缘淡的投影。 |
| `Generous whitespace` | 大留白 | 保留大量空白，让信息更清楚。 |
| `Sans-serif typeface` | 无衬线字体 | 笔画末端没有装饰角的现代字体。 |

## Techniques / 实现手法

- **Three.js 金属片阵列**: 用多块圆角薄板沿曲线依次排列，材质给高金属度、低粗糙度，配合环境贴图形成银灰反射和柔和高光。
- **序列入场动画**: 金属片按索引延迟约 0.05 到 0.1 秒出现，配合 0.8 到 1.2 秒 ease-out，可加轻微位移、旋转和透明度变化。
- **CSS 悬浮卡片**: 卡片用白色背景、1px 浅灰边框、border-radius 约 12px、box-shadow 做柔和投影，必要时加 backdrop-filter: blur(20px)。
- **渐隐遮罩**: 金属阵列靠近页面边缘和文字区时降低透明度，可用 linear-gradient mask 或透明材质渐变，避免压住标题。

## Best Used For / 适用场景

- AI 或自动化产品官网首屏
- 企业集成平台发布会页面
- SaaS 产品功能宣传动效

## Pitfalls to Avoid / 避坑提醒

- 金属片数量过多导致信息杂乱
- 彩色按钮和标签过多破坏高级感
- 动画速度太快会显得廉价

## Practice Exercise / 动手练习

选一个产品首屏，把主视觉换成 5 层渐隐卡片，设置 0.1 秒错峰入场和紫色主按钮，观察层级是否更清楚。

---

Credits belong to [@basit_designs](https://x.com/basit_designs/status/2128056264123195584). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
