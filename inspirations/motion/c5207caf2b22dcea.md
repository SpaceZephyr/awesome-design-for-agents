---
id: "c5207caf2b22dcea"
title: "Ringwriter"
category: "Motion"
category_zh: "动效"
creator: "@edo_lunardi"
source_url: "https://x.com/edo_lunardi/status/2079129478630977948"
poster: "https://media.spacedesign.art/media/c5207caf2b22dcea.jpg"
video: "https://media.spacedesign.art/media/c5207caf2b22dcea.mp4"
card_url: "https://spacedesign.art/card/inspiration/c5207caf2b22dcea"
tags: ["Motion typography", "Text on a path", "Draw-on animation", "Negative space", "Dark field", "Trim paths", "Ease in ease out", "Stroke dashoffset"]
tags_zh: ["动态排版", "路径文本", "书写动画", "负空间", "暗场", "修剪路径", "缓入缓出", "描边偏移"]
---

# Ringwriter

> **Category**: Motion (动效) · **Creator**: [@edo_lunardi](https://x.com/edo_lunardi) · [Original Post](https://x.com/edo_lunardi/status/2079129478630977948) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/c5207caf2b22dcea)

<p><a href="https://spacedesign.art/card/inspiration/c5207caf2b22dcea"><img src="https://media.spacedesign.art/media/c5207caf2b22dcea.jpg" alt="Ringwriter" width="720" /></a></p>

**Tags**: `Motion typography` `Text on a path` `Draw-on animation` `Negative space` `Dark field` `Trim paths` `Ease in ease out` `Stroke dashoffset`
**标签**: `动态排版` `路径文本` `书写动画` `负空间` `暗场` `修剪路径` `缓入缓出` `描边偏移`

## Overview / 设计概览

深黑极简动态封面，用低调留白突出 Ringwriter 字体动效

## Prompt for AI Agents (English)

```text
Create a minimal dark motion typography cover. Fill the screen with a deep charcoal background around #1F1F1F, with no decorative elements. Reserve a circular writing area in the center. Thin sans-serif text is slowly drawn along a circular path, using white strokes at 70% opacity and 1px stroke width. The drawing animation lasts 1.6 seconds with ease-in-out easing, a 200ms pause at the start, and a slight fade-out at the end. Keep the mood quiet, restrained, and precise.
```

## Agent 复刻提示词（中文）

```text
制作一个深黑极简动态字体短片封面，满屏背景使用接近 #1F1F1F 的深炭灰色，不放装饰元素。画面中心预留环形书写空间，文字以极细无衬线字体沿圆形路径缓慢写出，白色笔画透明度 70%，描边 1px。书写动画 1.6 秒，缓入缓出，起笔停顿 200ms，收笔轻微淡出，整体安静、克制、有精密仪器感。
```

## Design Highlights / 设计亮点

- **极致暗场**: 画面是接近纯黑的深炭灰，推测色值约 #1F1F1F，无装饰，注意力集中到文字与后续动效。
- **负形构图**: 整帧几乎全空，利用大面积负空间制造高级感，也为环形书写或文字变形预留运动区域。
- **低对比基调**: 无亮色、无投影、无渐变，采用弱反差视觉语言，适合让细小字距、笔画和缓动成为主角。
- **运动封面思维**: 静态帧不急于展示结果，像影片开场黑场，用停顿建立期待，让下一秒的文字动作更有张力。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `Motion typography` | 动态排版 | 让文字通过位置、笔画或形变产生动画。 |
| `Text on a path` | 路径文本 | 让文字沿着圆形或曲线排列和运动。 |
| `Draw-on animation` | 书写动画 | 笔画像被一笔一笔描绘出来的效果。 |
| `Negative space` | 负空间 | 画面中故意留空的区域，用来突出主体。 |
| `Dark field` | 暗场 | 用接近黑色的背景制造沉浸和聚焦。 |
| `Trim paths` | 修剪路径 | 控制线条从哪里开始显示和结束显示。 |
| `Ease in ease out` | 缓入缓出 | 动画开头和结尾慢，中间更顺畅。 |
| `Stroke dashoffset` | 描边偏移 | 通过改变虚线偏移量制作线条生长动画。 |

## Techniques / 实现手法

- **暗场画布**: 用全屏容器铺满深炭灰背景，建议 CSS 设置 body 背景 #1F1F1F，居中留空，隐藏滚动条。
- **文字路径动画**: 可用 SVG path 承载文字轨迹，通过 stroke-dashoffset 从 1 到 0 做书写显现，时长约 1.6 秒。
- **缓入缓出**: 动效用 cubic-bezier(0.65,0,0.35,1)，起笔和收笔放慢，中段加速，形成类似手写的节奏。
- **循环排版动效**: 在 After Effects 中用路径文本、修剪路径和不透明度关键帧；Web 端可用 Framer Motion 或 Lottie 复刻。

## Best Used For / 适用场景

- 字体品牌开场动画
- 写作工具启动页
- 高端产品发布预告

## Pitfalls to Avoid / 避坑提醒

- 背景过亮会削弱文字书写张力
- 动效太快会丢掉手写节奏感

## Practice Exercise / 动手练习

给自己产品名做 10 秒深色片头：深炭灰背景，文字沿圆弧用 1.6 秒写出，只保留轻微淡入淡出。

---

Credits belong to [@edo_lunardi](https://x.com/edo_lunardi/status/2079129478630977948). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
