---
id: "fbdd1e38b15ccf0d"
title: "Autumn Japan Travel Stack"
category: "Product"
category_zh: "产品"
creator: "@abtste11a"
source_url: "https://x.com/abtste11a/status/2119889892113273275"
poster: "https://media.spacedesign.art/media/fbdd1e38b15ccf0d.jpg"
video: "https://media.spacedesign.art/media/fbdd1e38b15ccf0d.mp4"
card_url: "https://spacedesign.art/card/inspiration/fbdd1e38b15ccf0d"
tags: ["floating card", "card stack", "soft shadow", "bar chart", "pill label", "visual hierarchy", "sans-serif typeface", "data visualization"]
tags_zh: ["悬浮卡片", "卡片堆叠", "柔和投影", "柱状图", "胶囊标签", "视觉层级", "无衬线字体", "数据可视化"]
---

# Autumn Japan Travel Stack

> **Category**: Product (产品) · **Creator**: [@abtste11a](https://x.com/abtste11a) · [Original Post](https://x.com/abtste11a/status/2119889892113273275) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/fbdd1e38b15ccf0d)

<p><a href="https://spacedesign.art/card/inspiration/fbdd1e38b15ccf0d"><img src="https://media.spacedesign.art/media/fbdd1e38b15ccf0d.jpg" alt="Autumn Japan Travel Stack" width="720" /></a></p>

**Tags**: `floating card` `card stack` `soft shadow` `bar chart` `pill label` `visual hierarchy` `sans-serif typeface` `data visualization`
**标签**: `悬浮卡片` `卡片堆叠` `柔和投影` `柱状图` `胶囊标签` `视觉层级` `无衬线字体` `数据可视化`

## Overview / 设计概览

旅行预算卡片堆叠，用色块和柱状图讲清日本秋旅行消费

## Prompt for AI Agents (English)

```text
Create a travel budget widget on a pale blue-gray background. Place a large rounded banner image at the top with Autumn in Japan and Nov 20. Below it, add a floating white budget card with about 32px border radius and a soft shadow. On the header, show a line icon and Budget on the left, and $3,300, of $3,800, 13% left on the right. Add three soft pill labels for Transport, Lodging, and Food. Build a seven-day bar chart, with a tall red bar on the 20th, light blue bars on the 22nd and 23rd, and light gray bars for the rest. Reveal half of a Dining card underneath. Use sans-serif typography, generous spacing, and gentle motion.
```

## Agent 复刻提示词（中文）

```text
制作一个浅灰蓝背景的旅行预算组件。顶部是大圆角横幅图，写 Autumn in Japan 和 Nov 20。下方是白色悬浮预算卡片，圆角约 32px，柔和投影；左侧线性图标加 Budget，右侧显示 $3,300、of $3,800、13% left。下面放三个淡色胶囊标签 Transport、Lodging、Food。主体是七日柱状图，20 日为高红柱，22、23 日为淡蓝柱，其余浅灰。底部露出半张 Dining 卡片。整体使用无衬线字体、宽松间距、柔和动画。
```

## Design Highlights / 设计亮点

- **悬浮卡片层次**: 顶部行程图、主预算卡、餐饮卡纵向堆叠，主卡最大最实，辅卡半藏在下方，形成清晰优先级。
- **低饱和柔和配色**: 浅灰蓝背景配白色卡片，支出用红橙、淡蓝、浅黄区分，颜色淡且统一，信息醒目但不刺眼。
- **数据一眼能读懂**: 右上放总额和剩余比例，类别标签直接嵌在图表上方；20 日红色高柱突出最大支出。
- **圆角轻拟物质感**: 卡片大致 28px 到 36px 大圆角，配柔和投影；图标放在浅灰圆形容器里，触感轻盈。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `floating card` | 悬浮卡片 | 带圆角和阴影、像浮在背景上的内容块。 |
| `card stack` | 卡片堆叠 | 多张卡片上下错开排列，制造层次和深度。 |
| `soft shadow` | 柔和投影 | 模糊范围大、透明度低的阴影，看起来更轻。 |
| `bar chart` | 柱状图 | 用竖条高低表示数量多少的图表。 |
| `pill label` | 胶囊标签 | 圆角接近半圆的小型分类标签。 |
| `visual hierarchy` | 视觉层级 | 通过大小、颜色和位置区分内容重要程度。 |
| `sans-serif typeface` | 无衬线字体 | 笔画末端没有装饰脚线，屏幕上更简洁易读。 |
| `data visualization` | 数据可视化 | 把数字转成图表，让人快速看懂趋势和对比。 |

## Techniques / 实现手法

- **CSS 圆角卡片与阴影**: 主卡片使用 border-radius 约 32px，box-shadow 用低透明度黑或灰，偏移约 0 16px、模糊约 30px。
- **Flexbox 信息布局**: 卡片头部用左右对齐，内部标签用 flex-wrap；柱状图底部用等宽网格，保证日期和柱子对齐。
- **CSS Grid 柱状图**: 七列 grid 对应七天，柱子用 align-items:flex-end 贴底，主支出柱高约 100%，其余按金额比例缩放。
- **交互动效**: 可给子卡片添加 translateY 和 opacity，进入时约 300ms 到 450ms，缓动使用 ease-out，形成轻柔上浮。

## Best Used For / 适用场景

- 旅行行程和预算概览
- 金融账单分类统计
- 会员权益或订单进度页

## Pitfalls to Avoid / 避坑提醒

- 卡片圆角、阴影过重会显得笨拙
- 图表颜色太多会削弱重点数据

## Practice Exercise / 动手练习

把现有账单页改成三张堆叠白卡，只突出一笔最高支出，用淡色标签区分三类，并统一 28px 以上圆角。

---

Credits belong to [@abtste11a](https://x.com/abtste11a/status/2119889892113273275). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
