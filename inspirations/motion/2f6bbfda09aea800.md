---
id: "2f6bbfda09aea800"
title: "Scalloped Place Cards"
category: "Motion"
category_zh: "动效"
creator: "@lottabydesign"
source_url: "https://x.com/lottabydesign/status/2066599958522843295"
poster: "https://media.spacedesign.art/media/2f6bbfda09aea800.jpg"
video: "https://media.spacedesign.art/media/2f6bbfda09aea800.mp4"
card_url: "https://spacedesign.art/card/inspiration/2f6bbfda09aea800"
tags: ["scalloped border", "arc carousel", "perspective scaling", "mask cutout", "pill segmented control", "soft easing", "vector motion", "color coding"]
tags_zh: ["齿孔边框", "弧形队列", "透视缩放", "遮罩挖空", "胶囊切换", "柔和缓动", "矢量动效", "色彩编码"]
---

# Scalloped Place Cards

> **Category**: Motion (动效) · **Creator**: [@lottabydesign](https://x.com/lottabydesign) · [Original Post](https://x.com/lottabydesign/status/2066599958522843295) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/2f6bbfda09aea800)

<p><a href="https://spacedesign.art/card/inspiration/2f6bbfda09aea800"><img src="https://media.spacedesign.art/media/2f6bbfda09aea800.jpg" alt="Scalloped Place Cards" width="720" /></a></p>

**Tags**: `scalloped border` `arc carousel` `perspective scaling` `mask cutout` `pill segmented control` `soft easing` `vector motion` `color coding`
**标签**: `齿孔边框` `弧形队列` `透视缩放` `遮罩挖空` `胶囊切换` `柔和缓动` `矢量动效` `色彩编码`

## Overview / 设计概览

邮票齿孔城市卡片沿弧形排开，渐变缩放营造画廊纵深感。

## Prompt for AI Agents (English)

```text
Create a horizontal city gallery on an off-white background. Place a pill-shaped Globe/Gallery toggle at the top center. Arrange square stamp-like cards along an arc from the back-left to front-right. Each card has evenly spaced semicircular scalloped edges and a large rounded white inner panel. Use bright lime green for the front card, followed by coral orange, soft purple, and pale cyan. Distant cards scale down and fade. Center the city name and a small tinted label. On click, the selected card glides to the front in 600ms with a soft ease-out motion.
```

## Agent 复刻提示词（中文）

```text
制作一个横向城市画廊。近白色背景，顶部居中放胶囊切换控件，含 Globe 和 Gallery。多张方形邮票卡片沿弧形从左后到右前排布，边缘是均匀半圆齿孔，内卡为白色大圆角。前景用亮绿色，随后依次用珊瑚橙、淡紫、浅青；远处卡片缩小、降低透明度。卡片中央显示城市名和浅绿色小标签。点击后卡片以 600ms 柔和弹性缓动滑到最前。
```

## Design Highlights / 设计亮点

- **齿孔边框母题**: 每张卡外围一圈半圆缺口，约 12 个等分，模拟邮票打孔，内卡留约 28px 宽彩色边。
- **弧形纵深布局**: 卡片从左后到右前排列，近处绿色卡片最大，远处卡片缩小并淡化，形成约 45 度透视队列。
- **高饱和分色**: 薄荷绿、珊瑚橙、淡紫、浅青依次区分城市，前景绿色最亮约 #54E81E，背景统一近白。
- **克制的文字层级**: 城市名用黑色中等字重无衬线，下方小标签用同色系浅底，整体居中，留白占卡片上半区。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `scalloped border` | 齿孔边框 | 边缘由连续半圆缺口组成的邮票形边框。 |
| `arc carousel` | 弧形队列 | 卡片沿曲线排列，用来表现前后关系。 |
| `perspective scaling` | 透视缩放 | 近处元素变大，远处元素变小的空间手法。 |
| `mask cutout` | 遮罩挖空 | 用遮罩把图形的一部分变透明。 |
| `pill segmented control` | 胶囊切换 | 圆角分段按钮，用来在两个视图间切换。 |
| `soft easing` | 柔和缓动 | 动画开始或结束时减速，看起来顺滑。 |
| `vector motion` | 矢量动效 | 用可无限缩放的图形制作动画，不易模糊。 |
| `color coding` | 色彩编码 | 用不同颜色帮助用户区分内容类别。 |

## Techniques / 实现手法

- **SVG 齿孔遮罩**: 用方形 path 加重复半圆形缺口，或 mask 挖掉边缘圆点；四边圆点按边长均分，缺口半径约 8 到 12px。
- **CSS 3D 排列**: 容器设 perspective:1200px，子项用 translate3d、rotateY 和 scale 排布，越靠左 scale 越小、opacity 越低。
- **惯性切换动效**: 点击卡片时整体沿轨道滑行，时长大致 500 到 700ms，缓动可用 cubic-bezier(.22,1,.36,1)。
- **Lottie 矢量动画**: 若在 App 或网页中播放成品，可在设计软件制作矢量卡片后导出 Lottie，保留透明背景和轻量文件。

## Best Used For / 适用场景

- 旅行城市选择入口
- 会员徽章或藏品展示
- 活动地点切换卡片

## Pitfalls to Avoid / 避坑提醒

- 齿孔大小不均会破坏邮票感
- 卡片过多时远处文字会难辨认

## Practice Exercise / 动手练习

选 5 个业务分类，做同款 SVG 齿孔卡，按大小和透明度排出前后层级，并加一次点击切换。

---

Credits belong to [@lottabydesign](https://x.com/lottabydesign/status/2066599958522843295). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
