---
id: "c2c31de417e9bddb"
title: "Sketchbook Hero Carousel"
category: "Web"
category_zh: "网页"
creator: "@matthewyuart"
source_url: "https://x.com/matthewyuart/status/2076105332108231087"
poster: "https://media.spacedesign.art/media/c2c31de417e9bddb.jpg"
video: "https://media.spacedesign.art/media/c2c31de417e9bddb.mp4"
card_url: "https://spacedesign.art/card/inspiration/c2c31de417e9bddb"
tags: ["Hero section", "Carousel", "Depth of field", "Collage", "Gaussian blur", "Perspective transform", "Letter spacing", "Soft shadow"]
tags_zh: ["英雄区", "轮播", "景深", "拼贴", "高斯模糊", "透视变换", "宽字距", "柔和投影"]
---

# Sketchbook Hero Carousel

> **Category**: Web (网页) · **Creator**: [@matthewyuart](https://x.com/matthewyuart) · [Original Post](https://x.com/matthewyuart/status/2076105332108231087) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/c2c31de417e9bddb)

<p><a href="https://spacedesign.art/card/inspiration/c2c31de417e9bddb"><img src="https://media.spacedesign.art/media/c2c31de417e9bddb.jpg" alt="Sketchbook Hero Carousel" width="720" /></a></p>

**Tags**: `Hero section` `Carousel` `Depth of field` `Collage` `Gaussian blur` `Perspective transform` `Letter spacing` `Soft shadow`
**标签**: `英雄区` `轮播` `景深` `拼贴` `高斯模糊` `透视变换` `宽字距` `柔和投影`

## Overview / 设计概览

手绘旅行速写本做成首屏轮播，真实拼贴和模糊大标题很有记忆点

## Prompt for AI Agents (English)

```text
Create a web hero carousel on a pale blue-gray background. Center an open travel sketchbook with a slight top-down perspective and soft large drop shadow. The left page has an Osaka Castle ticket collage, green circular stamp, small photo, and QR code; the right page shows an ink-and-watercolor Osaka Castle drawing. Behind the book, place an oversized blue-purple sans-serif name, Matthew Yu, blurred with a 12px to 20px Gaussian blur. Add small widely tracked top navigation, thin side arrows, centered OSAKA CASTLE caption, and a double down arrow. On slide change, translate and scale the book subtly with a gentle 600ms easing motion.
```

## Agent 复刻提示词（中文）

```text
制作一个网页首屏英雄轮播，浅灰蓝背景。中央是打开的旅行速写本，带轻微俯视透视和柔和大投影。左页拼贴大阪城门票、绿色圆形印章、小照片、二维码，右页放水彩钢笔大阪城。本子后方有超大蓝紫色姓名 Matthew Yu，使用无衬线字体并做 12px 到 20px 高斯模糊。顶部小字宽字距导航，左右用细线箭头，底部居中标注 OSAKA CASTLE 和向下双箭头。切换时本子轻微平移、缩放并回弹，600ms。
```

## Design Highlights / 设计亮点

- **实物拼贴焦点**: 打开的速写本居中，左页放门票、印章和照片，右页是大阪城水彩，纸张边缘略弯，层次真实。
- **景深式文字**: 姓名用大号蓝紫色无衬线字并强虚化，退到本子后方；小标题用浅灰宽字距，形成前后景深。
- **低干扰导航**: 背景为浅灰蓝，顶部导航和左右箭头只用细线或小字，把视觉中心让给作品。
- **柔和投影**: 本子下方是大面积淡灰投影，边缘扩散柔和，推测有轻微透视和悬浮感。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `Hero section` | 英雄区 | 网页打开后最上方的主视觉区域 |
| `Carousel` | 轮播 | 多张内容通过箭头左右切换 |
| `Depth of field` | 景深 | 用模糊和遮挡表现前后距离 |
| `Collage` | 拼贴 | 把纸张、照片、印章等素材叠放组合 |
| `Gaussian blur` | 高斯模糊 | 让画面均匀变虚的柔化效果 |
| `Perspective transform` | 透视变换 | 用 CSS 让平面元素看起来有空间角度 |
| `Letter spacing` | 宽字距 | 拉开字符之间的距离 |
| `Soft shadow` | 柔和投影 | 边缘淡且扩散范围大的阴影 |

## Techniques / 实现手法

- **CSS filter 模糊**: 背景姓名层设置 filter: blur(12px 至 20px)，透明度约 70%，z-index 放在本子图片下方。
- **3D 轮播布局**: 用 transform: rotateX/rotateY 和 perspective: 1200px 给本子加轻微透视，切换时左右平移。
- **柔和投影**: 投影可单独放椭圆 PNG，或用 box-shadow: 0 30px 60px rgba(0,0,0,.12)，配合圆角裁切。
- **缓动切换**: 翻页或切换建议 600ms 至 800ms，cubic-bezier(.22,1,.36,1)，结束带轻微回弹。

## Best Used For / 适用场景

- 设计师或插画师个人作品集首屏
- 旅行内容品牌的专题开场
- 手账、文具、艺术类产品展示

## Pitfalls to Avoid / 避坑提醒

- 背景文字模糊过轻，会抢主体焦点
- 本子素材边缘过硬，会失去真实纸感
- 切换动画幅度太大，容易造成眩晕

## Practice Exercise / 动手练习

选一张自己的手账或笔记照片，做成居中首屏；后方加 16px 模糊大标题，再补左右箭头和 600ms 切换。

---

Credits belong to [@matthewyuart](https://x.com/matthewyuart/status/2076105332108231087). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
