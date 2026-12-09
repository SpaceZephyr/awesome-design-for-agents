---
id: "30ab12fcaf61dba0"
title: "Shimmer-to-Image Reveal"
category: "Motion"
category_zh: "动效"
creator: "@dqnamo"
source_url: "https://x.com/dqnamo/status/2082481271671078928"
poster: "https://media.spacedesign.art/media/30ab12fcaf61dba0.jpg"
video: "https://media.spacedesign.art/media/30ab12fcaf61dba0.mp4"
card_url: "https://spacedesign.art/card/inspiration/30ab12fcaf61dba0"
tags: ["Shimmer loading", "Tile animation", "Image decoding", "Fade transition", "Staggered delay", "Easing curve", "Placeholder state", "Soft frosted surface"]
tags_zh: ["微光加载", "瓦片动画", "图像解码", "淡入淡出", "错峰延迟", "缓动曲线", "占位状态", "毛玻璃式轻质感"]
---

# Shimmer-to-Image Reveal

> **Category**: Motion (动效) · **Creator**: [@dqnamo](https://x.com/dqnamo) · [Original Post](https://x.com/dqnamo/status/2082481271671078928) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/30ab12fcaf61dba0)

<p><a href="https://spacedesign.art/card/inspiration/30ab12fcaf61dba0"><img src="https://media.spacedesign.art/media/30ab12fcaf61dba0.jpg" alt="Shimmer-to-Image Reveal" width="720" /></a></p>

**Tags**: `Shimmer loading` `Tile animation` `Image decoding` `Fade transition` `Staggered delay` `Easing curve` `Placeholder state` `Soft frosted surface`
**标签**: `微光加载` `瓦片动画` `图像解码` `淡入淡出` `错峰延迟` `缓动曲线` `占位状态` `毛玻璃式轻质感`

## Overview / 设计概览

灰阶瓦片微光占位，生成后落格显图，等待变成有预期的揭晓

## Prompt for AI Agents (English)

```text
Create a white webpage with a title and two lines of gray description at the top. Center a large light rounded panel containing a 4:3 image card. While generating, show a grid of light gray tiles that subtly drift and shimmer, with the text “Generating image...” centered. After the image decodes, tiles settle into place and fade out over about 500ms while the final image fades in. Keep the prompt text below, with 16–20px rounded corners, soft shadows, and generous whitespace.
```

## Agent 复刻提示词（中文）

```text
做一个白色网页，顶部放标题和两行灰色说明。中央是浅色大圆角卡片，里面居中放4比3图像生成卡。生成中显示由浅灰小方块组成的网格，方块轻微漂移、明暗循环，中央写“Generating image...”。图片解码后，方块在约500ms内归位并淡出，真实图片淡入。底部保留生成提示词，整体使用16到20px圆角、柔和阴影、充足留白。
```

## Design Highlights / 设计亮点

- **瓦片微光占位**: 浅灰方块随机分布在白色画布，亮度轻微漂移，比转圈更像图像正在显影。
- **克制的层级**: 外层大卡片约20px圆角和淡阴影，内层结果卡约20px圆角，留白充足，焦点集中。
- **居中揭晓构图**: 图像卡片位于页面中心，提示文字居中压在瓦片上，状态明确且不干扰最终图片。
- **柔和无刺激配色**: 背景接近#fcfcfc，瓦片只用#e6e6e6到#f7f7f7，文字用中深灰，长时间等待不刺眼。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `Shimmer loading` | 微光加载 | 用轻微明暗流动表示内容正在加载。 |
| `Tile animation` | 瓦片动画 | 把画面拆成小方块分别做位移和淡变。 |
| `Image decoding` | 图像解码 | 浏览器把图片数据准备到可显示的状态。 |
| `Fade transition` | 淡入淡出 | 通过透明度变化让元素柔和出现或消失。 |
| `Staggered delay` | 错峰延迟 | 让多个元素按先后顺序开始动画。 |
| `Easing curve` | 缓动曲线 | 控制动画起步、加速和收尾的速度。 |
| `Placeholder state` | 占位状态 | 真实内容出现前先展示的临时界面。 |
| `Soft frosted surface` | 毛玻璃式轻质感 | 用浅色、模糊和阴影做出柔和浮层感。 |

## Techniques / 实现手法

- **CSS Grid 瓦片网格**: 将占位层分成约12列8行，每格放浅灰方块；用随机透明度和错位尺寸形成不规则颗粒。
- **CSS shimmer 动画**: 用keyframes改opacity和translate，时长约1.6到2.4秒错峰循环，缓动ease-in-out，幅度控制在4px内。
- **图片解码后过渡**: 监听img.decode，占位瓦片在400到600ms内归位并淡出，真实图同时淡入，使用cubic-bezier过渡。
- **Canvas 或 CSS 裁剪**: 可把结果图切成同尺寸瓦片，每片从8px位移和0.7透明度归位，延迟按距离中心0到200ms递增。

## Best Used For / 适用场景

- AI文生图等待结果
- 图片素材异步加载
- 高清封面图渐进揭晓

## Pitfalls to Avoid / 避坑提醒

- 瓦片闪动过快，容易造成视觉疲劳
- 占位网格和最终图片尺寸对不齐

## Practice Exercise / 动手练习

给现有图片加载页加12乘8浅灰瓦片，循环改变透明度；图片加载完成后500ms内淡出占位层。

---

Credits belong to [@dqnamo](https://x.com/dqnamo/status/2082481271671078928). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
