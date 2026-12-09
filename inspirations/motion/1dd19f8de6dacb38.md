---
id: "1dd19f8de6dacb38"
title: "Point-and-Learn Vocabulary"
category: "Motion"
category_zh: "动效"
creator: "@CapWords"
source_url: "https://x.com/CapWords/status/2075557469418610989"
poster: "https://media.spacedesign.art/media/1dd19f8de6dacb38.jpg"
video: "https://media.spacedesign.art/media/1dd19f8de6dacb38.mp4"
card_url: "https://spacedesign.art/card/inspiration/1dd19f8de6dacb38"
tags: ["sticker outline", "background removal", "staggered grid", "spring animation", "soft drop shadow", "journal style", "visual hierarchy", "entrance animation"]
tags_zh: ["贴纸描边", "抠图", "错落网格", "弹簧动效", "柔和投影", "手账风", "视觉层级", "入场动效"]
---

# Point-and-Learn Vocabulary

> **Category**: Motion (动效) · **Creator**: [@CapWords](https://x.com/CapWords) · [Original Post](https://x.com/CapWords/status/2075557469418610989) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/1dd19f8de6dacb38)

<p><a href="https://spacedesign.art/card/inspiration/1dd19f8de6dacb38"><img src="https://media.spacedesign.art/media/1dd19f8de6dacb38.jpg" alt="Point-and-Learn Vocabulary" width="720" /></a></p>

**Tags**: `sticker outline` `background removal` `staggered grid` `spring animation` `soft drop shadow` `journal style` `visual hierarchy` `entrance animation`
**标签**: `贴纸描边` `抠图` `错落网格` `弹簧动效` `柔和投影` `手账风` `视觉层级` `入场动效`

## Overview / 设计概览

把单词做成拍立得贴纸，散点排布像真实记忆卡片，轻动效唤起学习兴趣。

## Prompt for AI Agents (English)

```text
Create an English vocabulary diary page. Use a warm white background with a very subtle light gray dot texture. Place a back arrow, serif date “Apr 19”, and small “18 Words” label at the top left. Arrange vocabulary items in a loose two-column waterfall layout. Each item is a cutout photo of real food or a scene with a 10px white outline, soft gray drop shadow, and slight random rotation. Put a bold rounded dark navy English label at the bottom of each image with a white sticker-like backing. On entrance or tap, cards spring up from 12px below at scale 0.94 to 1 over 400ms with gentle spring easing. Keep the interface clean, soft, and tactile like a handmade journal.
```

## Agent 复刻提示词（中文）

```text
做一个英语单词学习日记页。白色偏暖背景，带极淡灰色圆点纹理。顶部左侧放返回箭头、衬线体日期 Apr 19 和小字 18 Words。主体用两列错落瀑布流，每张卡片是真实食物或场景抠图，加 10px 白色外描边、柔和灰色投影、轻微随机旋转。图片底部叠加深蓝黑色粗圆体英文词，文字带白底，像贴纸标签。点击或入场时卡片从下方 12px、缩放 0.94 弹入，时长 400ms，使用轻微弹簧缓动。整体干净、温柔、有实体手账感。
```

## Design Highlights / 设计亮点

- **贴纸式卡片**: 图片抠出后加白色描边和柔和投影，模拟实体贴纸；标题压在底部，白边粗、阴影淡，识别度高。
- **松散记忆布局**: 卡片两列错落，大小和角度略不同，间距保持宽松；像把当天照片随手摊开，有日记感。
- **低干扰配色**: 背景接近白色，带极淡灰点纹理；文字用近黑色粗圆体，食物颜色自然成为视觉重点。
- **日期与内容分层**: 左上用大衬线日期和小字词数，页面信息很轻；主体留给贴纸，标题层级清楚不抢图。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `sticker outline` | 贴纸描边 | 给抠图主体外圈加一圈白边，像实体贴纸。 |
| `background removal` | 抠图 | 把主体从原照片背景中分离出来。 |
| `staggered grid` | 错落网格 | 卡片高度和位置不完全对齐，形成轻松布局。 |
| `spring animation` | 弹簧动效 | 元素运动带轻微回弹，像有弹性一样。 |
| `soft drop shadow` | 柔和投影 | 阴影透明度低、模糊大，用来制造悬浮感。 |
| `journal style` | 手账风 | 像手写日记和拼贴相册一样亲切有记录感。 |
| `visual hierarchy` | 视觉层级 | 通过字号、颜色和位置区分信息重要程度。 |
| `entrance animation` | 入场动效 | 页面或元素出现时播放的过渡动画。 |

## Techniques / 实现手法

- **图片抠图与贴纸描边**: 主体去底后叠加约 8 到 16px 白色外描边，再加低透明度灰色投影，模糊半径大致 12 到 20px。
- **轻量弹簧动效**: 入场可用 300 到 500ms 弹簧，位移 8 到 16px、缩放从 0.94 到 1，阻尼约 12 到 18。
- **不规则网格排版**: 用两列瀑布流或绝对定位，卡片旋转约负 8 度到正 8 度，垂直间距保持 32px 以上。
- **毛玻璃加载反馈**: 底部加载图标用半透明白底、模糊和马卡龙色分段圆弧，旋转一周约 1 到 1.2 秒。

## Best Used For / 适用场景

- 儿童或入门单词学习
- 每日饮食和生活记录
- 图片打卡型学习产品

## Pitfalls to Avoid / 避坑提醒

- 卡片旋转过大导致画面散乱
- 白边和阴影过重显得廉价
- 文字标签压住主体关键细节

## Practice Exercise / 动手练习

选 6 个业务关键词，配真实图片做成两列贴纸卡片，统一白边、阴影和 400ms 弹入，再录屏检查节奏。

---

Credits belong to [@CapWords](https://x.com/CapWords/status/2075557469418610989). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
