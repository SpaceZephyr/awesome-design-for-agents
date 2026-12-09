---
id: "2ef74d6bad3cd8f4"
title: "Border Beam for Swift & RN"
category: "Motion"
category_zh: "动效"
creator: "@Jakubantalik"
source_url: "https://x.com/Jakubantalik/status/2082141784113557790"
poster: "https://media.spacedesign.art/media/2ef74d6bad3cd8f4.jpg"
video: "https://media.spacedesign.art/media/2ef74d6bad3cd8f4.mp4"
card_url: "https://spacedesign.art/card/inspiration/2ef74d6bad3cd8f4"
tags: ["border beam", "path animation", "rounded stroke", "outer glow", "seamless loop", "alpha gradient", "glassmorphism", "mask clipping"]
tags_zh: ["边框光束", "路径动画", "圆角描边", "外发光", "无缝循环", "渐变透明度", "玻璃质感", "蒙版裁剪"]
---

# Border Beam for Swift & RN

> **Category**: Motion (动效) · **Creator**: [@Jakubantalik](https://x.com/Jakubantalik) · [Original Post](https://x.com/Jakubantalik/status/2082141784113557790) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/2ef74d6bad3cd8f4)

<p><a href="https://spacedesign.art/card/inspiration/2ef74d6bad3cd8f4"><img src="https://media.spacedesign.art/media/2ef74d6bad3cd8f4.jpg" alt="Border Beam for Swift &amp; RN" width="720" /></a></p>

**Tags**: `border beam` `path animation` `rounded stroke` `outer glow` `seamless loop` `alpha gradient` `glassmorphism` `mask clipping`
**标签**: `边框光束` `路径动画` `圆角描边` `外发光` `无缝循环` `渐变透明度` `玻璃质感` `蒙版裁剪`

## Overview / 设计概览

黑色手机屏上紫色光带沿圆角边框流动，克制又有未来感

## Prompt for AI Agents (English)

```text
Create a vertical mobile black-screen onboarding page. Use a near-black background, centered bold white title “Border beam”, smaller gray subtitle “Rotate”, and five evenly spaced page dots. A bright purple light beam travels along the screen’s rounded border, about 48px corner radius, fading from #B24DFF to transparent with a soft purple glow. Animate it in a seamless 2.5-second linear loop. Keep the look premium, minimal, and like glowing glass edges.
```

## Agent 复刻提示词（中文）

```text
制作一块竖向手机黑屏引导页，背景接近纯黑，中央放白色粗体标题 Border beam 和灰色小字 Rotate，下方五个小圆点分页指示。屏幕底部和左右边缘有一条亮紫色光束，贴着约 48px 圆角描边缓慢循环移动，颜色从 #B24DFF 渐隐到透明，带柔和紫色辉光。动效 2.5 秒无缝循环，线性速度，整体高级、克制、有玻璃边缘发光感。
```

## Design Highlights / 设计亮点

- **描边光束**: 亮紫色细线贴着屏幕大圆角走，底部最亮，两侧向上渐隐，像能量在边框里循环。
- **极暗背景**: 整体接近纯黑，只保留玻璃反光和紫色光晕，光束因此非常聚焦，画面不显吵。
- **居中信息层级**: 标题用白色粗体，副标题用灰色小字，下方五个指示点间距均等，视觉重心稳定。
- **真实玻璃质感**: 屏幕保留环境反射和指握遮挡，紫色光带有辉光，像从玻璃边缘发出，不像平面贴图。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `border beam` | 边框光束 | 沿元素边缘移动的一条发光线段。 |
| `path animation` | 路径动画 | 让图形沿着预先画好的线条运动。 |
| `rounded stroke` | 圆角描边 | 围绕圆角矩形边界画出的线条。 |
| `outer glow` | 外发光 | 图形边缘向外扩散的柔和亮光。 |
| `seamless loop` | 无缝循环 | 动画结尾能自然接回开头。 |
| `alpha gradient` | 渐变透明度 | 颜色从不透明慢慢变成透明。 |
| `glassmorphism` | 玻璃质感 | 模拟玻璃反光、折射和模糊的效果。 |
| `mask clipping` | 蒙版裁剪 | 只显示指定区域内的画面内容。 |

## Techniques / 实现手法

- **圆角路径动画**: 用 CAShapeLayer 或 SVG Path 画圆角矩形描边，让渐变线段沿 path 旋转，循环约 2 到 3 秒，linear 缓动。
- **渐变与外发光**: 线段使用紫到透明渐变，颜色大致 #B24DFF 到透明；配合 shadowRadius 约 8 到 16 的紫色外发光。
- **蒙版裁剪**: 在 Swift 用 CAShapeLayer mask，RN 可用 react-native-svg 或 Skia，把光束限制在圆角边框轨道内。
- **循环动效**: 通过旋转 dash 偏移或路径进度，让光带沿边缘持续移动，首尾帧一致，形成无缝 loop。

## Best Used For / 适用场景

- App 首次启动引导页
- AI 处理中的加载状态
- 高端硬件或会员功能入口

## Pitfalls to Avoid / 避坑提醒

- 光带太粗或颜色太艳会显得廉价
- 循环速度不稳会产生明显跳帧感

## Practice Exercise / 动手练习

给自己 App 的主按钮加一圈圆角光束，只在按下或加载时出现，测试 2.5 秒循环和紫色辉光强度。

---

Credits belong to [@Jakubantalik](https://x.com/Jakubantalik/status/2082141784113557790). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
