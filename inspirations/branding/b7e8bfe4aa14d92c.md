---
id: "b7e8bfe4aa14d92c"
title: "Bethesda Logo Reveal"
category: "Branding"
category_zh: "品牌"
creator: "@rebrandgallery"
source_url: "https://x.com/rebrandgallery/status/2127507057838293468"
poster: "https://media.spacedesign.art/media/b7e8bfe4aa14d92c.jpg"
video: "https://media.spacedesign.art/media/b7e8bfe4aa14d92c.mp4"
card_url: "https://spacedesign.art/card/inspiration/b7e8bfe4aa14d92c"
tags: ["logo reveal", "cinematic feel", "light sweep", "negative space", "easing curve", "mask", "glow", "vector animation"]
tags_zh: ["标志揭晓", "电影感", "扫光", "负空间", "缓动曲线", "蒙版", "辉光", "矢量动画"]
---

# Bethesda Logo Reveal

> **Category**: Branding (品牌) · **Creator**: [@rebrandgallery](https://x.com/rebrandgallery) · [Original Post](https://x.com/rebrandgallery/status/2127507057838293468) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/b7e8bfe4aa14d92c)

<p><a href="https://spacedesign.art/card/inspiration/b7e8bfe4aa14d92c"><img src="https://media.spacedesign.art/media/b7e8bfe4aa14d92c.jpg" alt="Bethesda Logo Reveal" width="720" /></a></p>

**Tags**: `logo reveal` `cinematic feel` `light sweep` `negative space` `easing curve` `mask` `glow` `vector animation`
**标签**: `标志揭晓` `电影感` `扫光` `负空间` `缓动曲线` `蒙版` `辉光` `矢量动画`

## Overview / 设计概览

纯黑开场的 Bethesda 标志揭晓，用极弱光痕制造电影感悬念

## Prompt for AI Agents (English)

```text
Create a cinematic logo reveal on a full black background. Place a white geometric Bethesda-style logo in the center, initially hidden. A very subtle narrow diagonal gray light streak with soft blur slowly sweeps across the mark using ease-in-out. Then reveal the logo with opacity, a slight scale movement, and delicate linework. Keep the white glow restrained, no flashing. Total duration about 2 seconds, hold the final frame for 0.8 seconds, with a calm, premium, mysterious mood.
```

## Agent 复刻提示词（中文）

```text
制作一个电影感品牌 Logo Reveal。整屏纯黑背景，中央放置白色几何化 Bethesda 风格标志，初始完全隐藏。先出现极弱的灰色斜向光痕，光带模糊、宽度很窄，以慢速 ease-in-out 扫过标志；随后标志通过透明度、轻微缩放和细腻描边显现，白光克制，无爆闪。总时长约 2 秒，结尾停留 0.8 秒，气氛沉稳、高级、神秘。
```

## Design Highlights / 设计亮点

- **极黑留白**: 画面几乎满铺黑色，信息压到最低，靠左上角极小暗痕引导视线，氛围克制且神秘。
- **电影式悬念**: 封面帧不完整展示 Logo，先让观众等待光效出现，适合品牌片的起势和记忆点。
- **低对比光痕**: 仅保留极细微、接近黑色的边缘反光，亮度差很小，避免廉价闪烁，质感更高级。
- **中心聚焦构图**: 推测后续标志位于画面中心，周围大量负空间，动效展开时注意力自然集中在品牌符号。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `logo reveal` | 标志揭晓 | 用动画把品牌标志逐步展示出来 |
| `cinematic feel` | 电影感 | 节奏、光影和留白像电影片头 |
| `light sweep` | 扫光 | 一条柔和光线从表面划过 |
| `negative space` | 负空间 | 故意留空来突出主体 |
| `easing curve` | 缓动曲线 | 控制动画加速和减速的方式 |
| `mask` | 蒙版 | 限制图形只在指定区域显示 |
| `glow` | 辉光 | 物体边缘发散出的柔和亮光 |
| `vector animation` | 矢量动画 | 用路径和形状制作，可无损缩放 |

## Techniques / 实现手法

- **CSS 深色舞台**: 背景设为 #000000，舞台占满视口；标志初始透明度 0，可用 transform: scale(1.04) 做轻微推进。
- **缓动发光动画**: 用 keyframes 控制 opacity、filter: brightness 和 drop-shadow，时长约 1800ms，缓动可选 cubic-bezier(.2,.8,.2,1)。
- **蒙版扫光**: 在文字或 SVG 标志上叠 linear-gradient 光带，用 mask-image 限制范围，配合 blur 8px 到 16px 做柔和扫过。
- **Lottie 矢量动效**: 可在 AE 中制作路径描边、透明度和微弱辉光，导出 Lottie；保持透明背景，方便网页和视频复用。

## Best Used For / 适用场景

- 品牌宣传片开场
- 游戏官网首屏加载
- 发布会大屏转场

## Pitfalls to Avoid / 避坑提醒

- 光效过亮会显得廉价
- 动画太快会削弱悬念感

## Practice Exercise / 动手练习

把自己产品的 SVG Logo 放到纯黑页面，做 2 秒扫光和淡入，只调透明度、缩放与模糊。

---

Credits belong to [@rebrandgallery](https://x.com/rebrandgallery/status/2127507057838293468). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
