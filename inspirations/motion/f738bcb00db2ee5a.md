---
id: "f738bcb00db2ee5a"
title: "Live Progress Pills"
category: "Motion"
category_zh: "动效"
creator: "@its_sslvr"
source_url: "https://x.com/its_sslvr/status/2082805912524230951"
poster: "https://media.spacedesign.art/media/f738bcb00db2ee5a.jpg"
video: "https://media.spacedesign.art/media/f738bcb00db2ee5a.mp4"
card_url: "https://spacedesign.art/card/inspiration/f738bcb00db2ee5a"
tags: ["pill shape", "fluid edge", "glow blur", "gradient mask", "progress bar", "path morphing", "loop easing", "visual hierarchy"]
tags_zh: ["胶囊按钮", "流体边缘", "发光模糊", "渐变遮罩", "进度条", "路径变形", "循环缓动", "视觉层级"]
---

# Live Progress Pills

> **Category**: Motion (动效) · **Creator**: [@its_sslvr](https://x.com/its_sslvr) · [Original Post](https://x.com/its_sslvr/status/2082805912524230951) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/f738bcb00db2ee5a)

<p><a href="https://spacedesign.art/card/inspiration/f738bcb00db2ee5a"><img src="https://media.spacedesign.art/media/f738bcb00db2ee5a.jpg" alt="Live Progress Pills" width="720" /></a></p>

**Tags**: `pill shape` `fluid edge` `glow blur` `gradient mask` `progress bar` `path morphing` `loop easing` `visual hierarchy`
**标签**: `胶囊按钮` `流体边缘` `发光模糊` `渐变遮罩` `进度条` `路径变形` `循环缓动` `视觉层级`

## Overview / 设计概览

黑色胶囊进度条，用发光流体边缘表现任务进度，科技感强。

## Prompt for AI Agents (English)

```text
Create three centered, stacked black pill-shaped progress bars on a white background. Use equal width, fully rounded corners, and generous vertical spacing. Put a white uppercase task title and muted gray subtitle on the left, with a large percentage on the right. Each progress area has a glowing fluid gradient edge in orange-purple, cyan-blue, or green-purple, shaped as soft waves with a 12 to 24px blurred halo. Animate the waves with a 2 to 4 second eased loop while keeping the percentage text stable and readable.
```

## Agent 复刻提示词（中文）

```text
制作三个居中堆叠的黑色胶囊进度条，白色背景，胶囊大圆角、等宽、垂直间距充足。左侧放白色大写任务标题和半透明灰色说明，右侧放大号百分比。进度区域使用发光流体渐变边缘，分别为橙紫、青蓝、绿紫；边缘是柔和波浪，带 12 到 24px 模糊光晕。波浪用 2 到 4 秒循环缓动，进度数字清晰稳定。
```

## Design Highlights / 设计亮点

- **胶囊容器**: 横向长圆角胶囊，圆角约为高度一半；深黑底配纯白文字，三张卡片等宽并保持较大垂直间距。
- **流体进度边界**: 进度末端不是直线，而是多层波浪轮廓；颜色沿边缘发光，像能量在边界流动，强化动态感。
- **克制的信息层级**: 左侧白色大写标题最醒目，下方小字降低透明度；右侧百分比字号最大，数字读取直接。
- **彩色光晕**: 三条分别使用橙紫、青蓝、绿紫色渐变，光从黑底中透出，和大面积留白形成强对比。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `pill shape` | 胶囊按钮 | 圆角接近高度一半的长圆角形状。 |
| `fluid edge` | 流体边缘 | 边界像液体一样有柔软波浪。 |
| `glow blur` | 发光模糊 | 用模糊让颜色像光一样扩散。 |
| `gradient mask` | 渐变遮罩 | 用蒙版控制渐变只显示在范围内。 |
| `progress bar` | 进度条 | 用长度或比例显示任务完成度。 |
| `path morphing` | 路径变形 | 让矢量图形的轮廓连续改变形状。 |
| `loop easing` | 循环缓动 | 动画循环播放，并带有自然加速减速。 |
| `visual hierarchy` | 视觉层级 | 用字号、颜色和位置区分信息主次。 |

## Techniques / 实现手法

- **SVG 波浪遮罩**: 用多层 SVG path 做不规则边缘，裁切彩色渐变层；通过 translateX 或 path morph 让波浪缓慢起伏。
- **CSS 渐变与模糊**: 进度层使用 linear-gradient，叠加 blur 约 12 到 24px 的发光层，再用 overflow:hidden 限制在胶囊内。
- **循环缓动**: 动画时长推测 2 到 4 秒，使用 ease-in-out infinite alternate；波浪位移小，避免进度数字跳动。
- **响应式进度绑定**: 进度层宽度绑定百分比，例如 58%；末端波浪定位在宽度右侧，数值变化时用 300ms 过渡。

## Best Used For / 适用场景

- AI 任务处理进度
- 模型训练后台
- 文件迁移或同步页面

## Pitfalls to Avoid / 避坑提醒

- 光晕过亮导致文字看不清
- 波浪幅度太大影响百分比判断

## Practice Exercise / 动手练习

把现有上传进度条改成黑色胶囊，并在进度末端加一层轻微模糊的渐变波浪，观察可读性。

---

Credits belong to [@its_sslvr](https://x.com/its_sslvr/status/2082805912524230951). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
