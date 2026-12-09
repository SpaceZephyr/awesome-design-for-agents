---
id: "561ee209dba0effd"
title: "Fabric Calendar Component"
category: "Product"
category_zh: "产品"
creator: "@AdityaSur11"
source_url: "https://x.com/AdityaSur11/status/2126700140891451530"
poster: "https://media.spacedesign.art/media/561ee209dba0effd.jpg"
video: "https://media.spacedesign.art/media/561ee209dba0effd.mp4"
card_url: "https://spacedesign.art/card/inspiration/561ee209dba0effd"
tags: ["Glassmorphism", "Dark mode", "Date range picker", "Pill button", "Outline icon", "Backdrop blur", "Spring easing", "Soft shadow"]
tags_zh: ["玻璃拟态", "深色模式", "日期范围选择器", "胶囊按钮", "线性图标", "背景模糊", "弹性缓动", "柔和阴影"]
---

# Fabric Calendar Component

> **Category**: Product (产品) · **Creator**: [@AdityaSur11](https://x.com/AdityaSur11) · [Original Post](https://x.com/AdityaSur11/status/2126700140891451530) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/561ee209dba0effd)

<p><a href="https://spacedesign.art/card/inspiration/561ee209dba0effd"><img src="https://media.spacedesign.art/media/561ee209dba0effd.jpg" alt="Fabric Calendar Component" width="720" /></a></p>

**Tags**: `Glassmorphism` `Dark mode` `Date range picker` `Pill button` `Outline icon` `Backdrop blur` `Spring easing` `Soft shadow`
**标签**: `玻璃拟态` `深色模式` `日期范围选择器` `胶囊按钮` `线性图标` `背景模糊` `弹性缓动` `柔和阴影`

## Overview / 设计概览

暗色玻璃质感日期范围选择器，极简中透出细腻层次。

## Prompt for AI Agents (English)

```text
Create a date range picker in a dark product UI with a near-black charcoal background. Place a horizontal pill control in the center, 48px tall, 999px border radius, semi-transparent dark gray fill, 1px translucent white border, soft shadow, and backdrop blur. Put a 20px thin calendar icon on the left, the white text “Nov 28 - Dec 2” in the middle, and a thin chevron on the right. On hover, slightly brighten the fill. On click, fade and scale a calendar panel in over 180 to 260ms with a subtle spring feel. Keep the whole component minimal, quiet, and refined.
```

## Agent 复刻提示词（中文）

```text
制作一个深色产品界面中的日期范围选择器，页面背景为接近黑色的深灰。中央放一个横向胶囊控件，高度48px，圆角999px，深灰半透明背景，1px半透明白色描边，轻微外阴影和背景模糊。左侧放20px细线日历图标，中间显示白色日期文本“Nov 28 - Dec 2”，右侧放细线下拉箭头。悬停时背景微微变亮，点击后日历面板以180至260毫秒轻微缩放和淡入展开，整体简洁、安静、精致。
```

## Design Highlights / 设计亮点

- **暗色层次**: 背景接近纯黑，日期控件用深灰浮层拉开层级，信息少但边界清楚。
- **胶囊布局**: 控件为大圆角横条，左日历图标、中间日期、右下箭头，间距均衡。
- **克制图标**: 线性日历和下拉箭头使用细描边，颜色比文字稍弱，保持轻量。
- **弱光质感**: 控件边缘带轻微明暗变化，推测有柔和阴影和细微玻璃效果。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `Glassmorphism` | 玻璃拟态 | 半透明、模糊和细边框做出玻璃感。 |
| `Dark mode` | 深色模式 | 以黑色和深灰为主的界面配色。 |
| `Date range picker` | 日期范围选择器 | 用来选择开始日期和结束日期的控件。 |
| `Pill button` | 胶囊按钮 | 两端完全圆角的长条形按钮。 |
| `Outline icon` | 线性图标 | 只用线条绘制、没有填充色块的图标。 |
| `Backdrop blur` | 背景模糊 | 让控件后面的内容变模糊的视觉效果。 |
| `Spring easing` | 弹性缓动 | 动画结束时带一点回弹的运动曲线。 |
| `Soft shadow` | 柔和阴影 | 扩散较大、边缘不生硬的投影。 |

## Techniques / 实现手法

- **CSS 深色玻璃拟态**: 用深色半透明背景、1px 半透明白描边、约20至30px模糊和柔和阴影实现。
- **弹性下拉动效**: 展开面板可用 transform scale 与 opacity，时长约180至260ms，缓动带轻微回弹。
- **Flex 图标对齐**: display:flex，左右图标贴边，文字左对齐，高度约44至48px，圆角约999px。
- **SVG 线性图标**: 日历和箭头用约1.5px描边SVG，尺寸约20px，颜色降低到70%左右白。

## Best Used For / 适用场景

- 数据报表按周筛选
- 预订和日程时间选择
- 后台任务按日期查询

## Pitfalls to Avoid / 避坑提醒

- 暗色对比不足导致文字难读
- 模糊和阴影过重显得脏

## Practice Exercise / 动手练习

给自己的后台页做同款深色筛选条，先写静态胶囊，再加入悬停变亮和240毫秒淡入面板。

---

Credits belong to [@AdityaSur11](https://x.com/AdityaSur11/status/2126700140891451530). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
