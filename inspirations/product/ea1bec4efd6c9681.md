---
id: "ea1bec4efd6c9681"
title: "Interfere Landing Directions"
category: "Product"
category_zh: "产品"
creator: "@paulfaivret"
source_url: "https://x.com/paulfaivret/status/2092246969389322670"
poster: "https://media.spacedesign.art/media/ea1bec4efd6c9681.jpg"
video: "https://media.spacedesign.art/media/ea1bec4efd6c9681.mp4"
card_url: "https://spacedesign.art/card/inspiration/ea1bec4efd6c9681"
tags: ["full-screen hero", "digital illustration", "depth of field blur", "visual framing", "parallax motion", "frosted glass effect", "pill button", "gradient overlay"]
tags_zh: ["满屏首屏", "数字插画", "景深虚化", "视觉画框", "视差滚动", "毛玻璃效果", "胶囊按钮", "渐变遮罩"]
---

# Interfere Landing Directions

> **Category**: Product (产品) · **Creator**: [@paulfaivret](https://x.com/paulfaivret) · [Original Post](https://x.com/paulfaivret/status/2092246969389322670) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/ea1bec4efd6c9681)

<p><a href="https://spacedesign.art/card/inspiration/ea1bec4efd6c9681"><img src="https://media.spacedesign.art/media/ea1bec4efd6c9681.jpg" alt="Interfere Landing Directions" width="720" /></a></p>

**Tags**: `full-screen hero` `digital illustration` `depth of field blur` `visual framing` `parallax motion` `frosted glass effect` `pill button` `gradient overlay`
**标签**: `满屏首屏` `数字插画` `景深虚化` `视觉画框` `视差滚动` `毛玻璃效果` `胶囊按钮` `渐变遮罩`

## Overview / 设计概览

把 B2B 软件页做成治愈系城市公园插画，用放松感传递无 bug。

## Prompt for AI Agents (English)

```text
Create a 16:9 product landing page hero with a full-screen soothing digital illustration: Central Park framing a golden-hour New York skyline, Empire State Building centered, large trees on both sides, blurred grass and lake in the foreground, warm yellow clouds and birds in the sky. Use a transparent top navbar with Interfere on the left, About, Careers, Changelog in the center, and Log in plus a frosted white Join waitlist button on the right. Place a large white sans-serif headline around the lower center: Enjoy life. Your software is bug-free. Add two lines of translucent white supporting copy and a white pill button saying Request a demo. Animate clouds drifting slowly, birds moving subtly, and gentle parallax on mouse move.
```

## Agent 复刻提示词（中文）

```text
制作一个 16:9 产品官网首屏，满屏治愈系数字插画：中央公园视角眺望金色黄昏的纽约天际线，帝国大厦居中，左右两棵大树形成画框，前景虚化草地、湖水，天空有暖黄云朵和飞鸟。顶部透明导航，左侧品牌名 Interfere，中间 About、Careers、Changelog，右侧 Log in 和白色半透明 Join waitlist。画面中下放置白色无衬线大标题 Enjoy life. Your software is bug-free. 下方两行低透明白说明文案，底部是白色胶囊按钮 Request a demo。云层慢速漂移，飞鸟轻微移动，鼠标移动产生轻微视差。
```

## Design Highlights / 设计亮点

- **对称式视线引导**: 左右大树形成自然画框，帝国大厦居中，主标题压在城市与树林交界处，视线自动落到文案。
- **金色黄昏配色**: 天空是蓝青到暖黄的渐变，建筑统一金橙色，前景用深绿压住画面，整体温暖又安定。
- **插画景深层次**: 前景草地做虚化，中景树木清晰，远景城市略柔；云层、飞鸟和水面增加空间纵深。
- **极简文字系统**: 大标题约 50 到 60px，白色无衬线字重较轻；正文低透明白，按钮为 999px 白色胶囊。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `full-screen hero` | 满屏首屏 | 打开网页后占满第一屏的主视觉区域。 |
| `digital illustration` | 数字插画 | 用软件或 AI 绘制的非真实摄影画面。 |
| `depth of field blur` | 景深虚化 | 让前景或远景模糊，突出主要层次。 |
| `visual framing` | 视觉画框 | 用两侧元素围住主体，引导视线聚焦。 |
| `parallax motion` | 视差滚动 | 不同图层以不同速度移动，产生纵深感。 |
| `frosted glass effect` | 毛玻璃效果 | 半透明背景加模糊，透出后方内容。 |
| `pill button` | 胶囊按钮 | 圆角等于高度一半的长圆形按钮。 |
| `gradient overlay` | 渐变遮罩 | 用透明到有色的渐变层提升文字可读性。 |

## Techniques / 实现手法

- **AI 插画背景与 WebP 优化**: 先生成 16:9 治愈系全景插画，再压缩为 WebP 或 AVIF；桌面满屏展示，移动端居中裁切关键区域。
- **CSS 渐变遮罩**: 底部叠加深绿到透明的线性渐变，可用 linear-gradient 和低透明度黑色遮罩，保证按钮和正文可读。
- **慢速视差动画**: 云层和飞鸟用 transform: translateX 做 20 到 40 秒循环；鼠标移动时各层位移 4 到 12px。
- **毛玻璃导航**: 顶部栏使用 backdrop-filter: blur(16px)，背景为 rgba(255,255,255,0.08)，文字保持 85% 白。

## Best Used For / 适用场景

- AI 工具或开发者产品官网首屏
- 强调轻松体验的 SaaS 落地页
- 产品发布会预热页面

## Pitfalls to Avoid / 避坑提醒

- 插画细节过多导致标题不清楚
- 暖色太满会显得廉价或儿童化
- 移动端直接缩放会让主体变小

## Practice Exercise / 动手练习

选一张自己产品的情绪场景图，按前景、主体、远景三层重排，再加上居中标题和一个胶囊按钮。

---

Credits belong to [@paulfaivret](https://x.com/paulfaivret/status/2092246969389322670). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
