---
id: "a0fa1a5c26dac05c"
title: "Box-Pop Bookmark"
category: "3D"
category_zh: "3D"
creator: "@turaluix"
source_url: "https://x.com/turaluix/status/2080720630534865182"
poster: "https://media.spacedesign.art/media/a0fa1a5c26dac05c.jpg"
video: "https://media.spacedesign.art/media/a0fa1a5c26dac05c.mp4"
card_url: "https://spacedesign.art/card/inspiration/a0fa1a5c26dac05c"
tags: ["Pill Button", "Bookmark Icon", "Fully Rounded Corners", "Low-contrast Palette", "Sans-serif Typeface", "Spring Animation", "Soft Shadow", "Microinteraction"]
tags_zh: ["胶囊按钮", "书签图标", "全圆角", "低对比配色", "无衬线字体", "弹性动画", "柔和阴影", "微交互"]
---

# Box-Pop Bookmark

> **Category**: 3D (3D) · **Creator**: [@turaluix](https://x.com/turaluix) · [Original Post](https://x.com/turaluix/status/2080720630534865182) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/a0fa1a5c26dac05c)

<p><a href="https://spacedesign.art/card/inspiration/a0fa1a5c26dac05c"><img src="https://media.spacedesign.art/media/a0fa1a5c26dac05c.jpg" alt="Box-Pop Bookmark" width="720" /></a></p>

**Tags**: `Pill Button` `Bookmark Icon` `Fully Rounded Corners` `Low-contrast Palette` `Sans-serif Typeface` `Spring Animation` `Soft Shadow` `Microinteraction`
**标签**: `胶囊按钮` `书签图标` `全圆角` `低对比配色` `无衬线字体` `弹性动画` `柔和阴影` `微交互`

## Overview / 设计概览

极简胶囊书签计数，灰白层次克制，柔和立体最打动人。

## Prompt for AI Agents (English)

```text
Create a minimal 3D-style bookmark count button. Place a horizontal pill container in the center of a pure white background, with fully rounded corners, a very light gray-white fill, and a subtle soft shadow. On the left, use a light gray bookmark glyph, and on the right show the medium gray number 35 in a modern sans-serif typeface. Vertically center the icon and number with generous spacing. On click, the button slightly presses down and springs back, while the bookmark performs a tiny flip or pop-up. Keep the animation between 200ms and 300ms, clean, restrained, and soft.
```

## Agent 复刻提示词（中文）

```text
制作一个极简 3D 风格书签计数按钮：纯白背景中央放横向胶囊容器，全圆角，浅灰白色，带极淡柔和阴影。左侧是浅灰色书签线性面性图标，右侧是中灰色数字 35，使用现代无衬线字体，图标和数字垂直居中，间距宽松。点击时按钮轻微下沉并弹性回弹，书签可做一次很小的翻转或弹起，动画 200 到 300ms，整体干净、克制、柔和。
```

## Design Highlights / 设计亮点

- **居中胶囊构图**: 白色大画布中放置横向胶囊按钮，图标与数字垂直居中，左右留白稳定，视觉焦点明确。
- **克制灰白配色**: 背景为纯白，容器是极浅灰白，书签用浅灰，数字用中灰，层级靠明度区分，没有多余装饰。
- **清晰图标语义**: 书签图标为矩形底部内收尖角，宽度大致占数字区域一半，和“35”保持约半个图标的间距。
- **柔和轻量质感**: 胶囊边缘带极轻微阴影或灰度变化，圆角接近全圆角，整体像悬浮的浅色控件。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `Pill Button` | 胶囊按钮 | 圆角半径等于高度一半的横向按钮。 |
| `Bookmark Icon` | 书签图标 | 表示收藏或保存内容的小图形。 |
| `Fully Rounded Corners` | 全圆角 | 边角圆弧很大，两端接近半圆形。 |
| `Low-contrast Palette` | 低对比配色 | 颜色明暗差距小，视觉更柔和。 |
| `Sans-serif Typeface` | 无衬线字体 | 笔画末端没有装饰脚，简洁现代。 |
| `Spring Animation` | 弹性动画 | 元素回弹时带轻微惯性和过冲。 |
| `Soft Shadow` | 柔和阴影 | 模糊大、颜色淡，像物体轻轻浮起。 |
| `Microinteraction` | 微交互 | 点击、收藏等小动作上的即时反馈。 |

## Techniques / 实现手法

- **CSS 胶囊按钮**: 用 border-radius: 999px 做全圆角，内边距可设为 28px 48px，flex 居中排列图标和数字。
- **SVG 书签图形**: 用 path 绘制顶部平直、两侧垂直、底部收尖的书签，填充 #d8d8d8，避免位图发虚。
- **低对比层级**: 容器大致用 #f7f7f7，数字用 #777777，背景 #ffffff，通过 10% 到 20% 明度差分层。
- **轻阴影与弹性反馈**: 点击时缩放 0.96 再回 1，时长 220ms，缓动 cubic-bezier(.2,.9,.3,1.2)，阴影保持很淡。

## Best Used For / 适用场景

- 内容收藏数量展示
- 文章或商品保存入口
- 个人书签统计卡片

## Pitfalls to Avoid / 避坑提醒

- 灰色过浅导致数字不可读
- 阴影和动画过重破坏极简感

## Practice Exercise / 动手练习

把自己产品里的收藏按钮改成浅灰胶囊样式，加入 SVG 书签、数量文字和 220ms 弹性点击反馈。

---

Credits belong to [@turaluix](https://x.com/turaluix/status/2080720630534865182). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
