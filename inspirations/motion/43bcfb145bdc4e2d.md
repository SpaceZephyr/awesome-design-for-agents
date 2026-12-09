---
id: "43bcfb145bdc4e2d"
title: "Sign-and-Send Document Flow"
category: "Motion"
category_zh: "动效"
creator: "@nickpylll"
source_url: "https://x.com/nickpylll/status/1830533429697392656"
poster: "https://media.spacedesign.art/media/43bcfb145bdc4e2d.jpg"
video: "https://media.spacedesign.art/media/43bcfb145bdc4e2d.mp4"
card_url: "https://spacedesign.art/card/inspiration/43bcfb145bdc4e2d"
tags: ["Bottom sheet", "Glassmorphism", "Pill button", "Visual hierarchy", "Backdrop blur", "Line icon", "Dashed divider", "Easing curve"]
tags_zh: ["底部弹层", "玻璃拟态", "胶囊按钮", "视觉层级", "背景模糊", "线性图标", "虚线分隔", "缓动曲线"]
---

# Sign-and-Send Document Flow

> **Category**: Motion (动效) · **Creator**: [@nickpylll](https://x.com/nickpylll) · [Original Post](https://x.com/nickpylll/status/1830533429697392656) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/43bcfb145bdc4e2d)

<p><a href="https://spacedesign.art/card/inspiration/43bcfb145bdc4e2d"><img src="https://media.spacedesign.art/media/43bcfb145bdc4e2d.jpg" alt="Sign-and-Send Document Flow" width="720" /></a></p>

**Tags**: `Bottom sheet` `Glassmorphism` `Pill button` `Visual hierarchy` `Backdrop blur` `Line icon` `Dashed divider` `Easing curve`
**标签**: `底部弹层` `玻璃拟态` `胶囊按钮` `视觉层级` `背景模糊` `线性图标` `虚线分隔` `缓动曲线`

## Overview / 设计概览

蓝色玻璃签署卡，层级清、轻透柔，主按钮明确。

## Prompt for AI Agents (English)

```text
Design a portrait iPhone document signing bottom sheet. Use a blue linear gradient, darker at the top and lighter at the bottom. A white rounded sheet slides up from the bottom, containing a document icon, agreement title, company name, reference number, contact name Phil Norman, dashed divider, Project APR label, and amount $12 000.00. Place a translucent glass Cancel pill button next to a white primary Sign button with a thin signature-pen icon. Use an SF Pro style typeface, light-blue labels, white primary text, generous spacing, and a smooth 320ms easing animation.
```

## Agent 复刻提示词（中文）

```text
设计 iPhone 竖屏文档签署底部弹层，背景为上深下浅的蓝色线性渐变。白色圆角卡片从底部滑入，内容包含纸张图标、合同标题、公司名、编号、联系人 Phil Norman、虚线分隔、Project APR 和金额 $12 000.00。底部并排放 Cancel 半透明玻璃胶囊按钮和 Sign 白色主按钮，配签名笔线性图标。使用 SF Pro 风格字体，标签浅蓝，主信息白色，整体留白充足，动效 320ms 轻柔缓动。
```

## Design Highlights / 设计亮点

- **蓝色渐变层级**: 上深下浅的蓝色底，白色主文字最突出；浅蓝标签和编号退后，信息按强弱排列。
- **玻璃拟态按钮**: Cancel 用半透明浅蓝胶囊，Sign 用纯白胶囊配黑色图标，主次一眼分清。
- **文档化排版**: 大标题、联系人、金额分三组，中间用虚线分隔，留白约 24 到 32px，阅读轻松。
- **克制视觉符号**: 纸张、下载、签名笔三类线性小图标尺寸统一，颜色跟随文字层级，没有抢内容。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `Bottom sheet` | 底部弹层 | 从屏幕底部升起的浮层，适合短任务。 |
| `Glassmorphism` | 玻璃拟态 | 半透明、模糊、带细边框的质感。 |
| `Pill button` | 胶囊按钮 | 两端完全圆角、形状像胶囊的按钮。 |
| `Visual hierarchy` | 视觉层级 | 用大小、颜色和位置区分信息轻重。 |
| `Backdrop blur` | 背景模糊 | 模糊元素后面的内容，制造透感。 |
| `Line icon` | 线性图标 | 主要用细线勾勒的简洁图标。 |
| `Dashed divider` | 虚线分隔 | 用断续横线划分不同信息区域。 |
| `Easing curve` | 缓动曲线 | 控制动画起步和收尾速度的规则。 |

## Techniques / 实现手法

- **CSS 玻璃拟态**: 半透明卡片可用 rgba(255,255,255,0.18) 背景，配 backdrop-filter: blur(24px) 和细边框。
- **线性渐变背景**: 蓝色背景推测从 #4f9bd4 过渡到 #9ed0ef，角度约 160deg，形成柔和深度。
- **胶囊按钮布局**: 两个按钮高度约 64px，圆角为高度一半；Cancel 宽约 45%，Sign 宽约 48%，间距约 12px。
- **底部弹层动效**: 卡片从底部上移约 40px 到原位，时长 320ms，用 cubic-bezier(.2,.8,.2,1)，透明度 0 到 1。

## Best Used For / 适用场景

- 合同确认和电子签署
- 付款金额确认
- 重要文件发送前复核

## Pitfalls to Avoid / 避坑提醒

- 透明度过低导致文字难读
- 按钮权重接近，用户分不清主次

## Practice Exercise / 动手练习

选自己产品里的确认弹窗，改成蓝底玻璃弹层，区分标签和主信息，再做一主一次两个胶囊按钮。

---

Credits belong to [@nickpylll](https://x.com/nickpylll/status/1830533429697392656). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
