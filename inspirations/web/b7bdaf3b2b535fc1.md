---
id: "b7bdaf3b2b535fc1"
title: "Highlighter Stacking"
category: "Web"
category_zh: "网页"
creator: "@lovishotherdays"
source_url: "https://x.com/lovishotherdays/status/2128958526152429798"
poster: "https://media.spacedesign.art/media/b7bdaf3b2b535fc1.jpg"
video: "https://media.spacedesign.art/media/b7bdaf3b2b535fc1.mp4"
card_url: "https://spacedesign.art/card/inspiration/b7bdaf3b2b535fc1"
tags: ["highlighter effect", "stacked highlights", "staggered animation", "scroll-triggered animation", "serif typography", "translucent overlap", "drop-cap logo mark", "low-contrast palette"]
tags_zh: ["荧光笔高亮", "堆叠高亮", "交错动画", "滚动触发", "衬线字体", "半透明叠加", "首字图标", "低对比配色"]
---

# Highlighter Stacking

> **Category**: Web (网页) · **Creator**: [@lovishotherdays](https://x.com/lovishotherdays) · [Original Post](https://x.com/lovishotherdays/status/2128958526152429798) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/b7bdaf3b2b535fc1)

<p><a href="https://spacedesign.art/card/inspiration/b7bdaf3b2b535fc1"><img src="https://media.spacedesign.art/media/b7bdaf3b2b535fc1.jpg" alt="Highlighter Stacking" width="720" /></a></p>

**Tags**: `highlighter effect` `stacked highlights` `staggered animation` `scroll-triggered animation` `serif typography` `translucent overlap` `drop-cap logo mark` `low-contrast palette`
**标签**: `荧光笔高亮` `堆叠高亮` `交错动画` `滚动触发` `衬线字体` `半透明叠加` `首字图标` `低对比配色`

## Overview / 设计概览

用荧光笔逐句标记文字，把阅读过程做成安静的堆叠动效

## Prompt for AI Agents (English)

```text
Create a minimalist white webpage featuring a research manifesto in the center. Use large, light-gray serif type, generous line height, and left-aligned text. Place the initial H of Humanity.zip inside a small soft-gray rounded square. On load or scroll, reveal translucent highlighter strokes sentence by sentence, expanding from left to right over 400 to 700 ms with ease-out. Let the subtle color layers overlap slightly, keeping the whole page calm, restrained, and editorial.
```

## Agent 复刻提示词（中文）

```text
做一个极简白底网页，中央放一段研究宣言，使用大号浅灰色衬线字体、宽松行高和左对齐排版。品牌名 Humanity.zip 的首字母 H 放在浅灰圆角方块中。页面加载或滚动时，句子依次出现半透明荧光笔高亮，色块从左向右展开，400 到 700 毫秒，ease-out，多层颜色轻微叠加，整体安静、克制、有纸质阅读感。
```

## Design Highlights / 设计亮点

- **极弱对比**: 整体接近白底，文字和图标是很浅的灰色，画面克制，注意力集中在文字本身。
- **衬线排版**: 推测使用衬线字体，大字号、宽松行高，长句按语义换行，像研究报告封面。
- **首字标识**: 首字母 H 放在浅灰圆角方块里，后续文字自然接在右侧，形成品牌记忆点。
- **高亮堆叠**: 高亮条按句子逐层出现，不同半透明色块轻微叠加，形成温和的层次和阅读节奏。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `highlighter effect` | 荧光笔高亮 | 像记号笔一样在文字下面刷出半透明色块。 |
| `stacked highlights` | 堆叠高亮 | 多层高亮条先后出现并轻微叠在一起。 |
| `staggered animation` | 交错动画 | 多个元素按短延迟依次开始运动。 |
| `scroll-triggered animation` | 滚动触发 | 内容进入可视区域后才播放动画。 |
| `serif typography` | 衬线字体 | 笔画末端有装饰，适合正式和编辑感文字。 |
| `translucent overlap` | 半透明叠加 | 带透明度的颜色重叠后产生更深的混合色。 |
| `drop-cap logo mark` | 首字图标 | 把第一个字母放大或放进图形里作为标识。 |
| `low-contrast palette` | 低对比配色 | 文字和背景色差小，视觉柔和但要保证可读。 |

## Techniques / 实现手法

- **CSS 渐变高亮**: 用 linear-gradient 做文字背景，background-size 控制初始为 0 或 100%，过渡约 400ms 到 700ms。
- **IntersectionObserver**: 监听每个句子进入视口，再依次添加 visible 类，形成随滚动逐句点亮的效果。
- **交错动画**: 给多段文字设置 animation-delay，间隔约 120ms 到 240ms，缓动可使用 ease-out。
- **混排背景块**: 首字母用 inline-block 容器，设置浅灰背景、约 8px 到 12px 圆角和固定宽高。

## Best Used For / 适用场景

- 研究报告首页
- 品牌宣言介绍
- 长文阅读进度提示

## Pitfalls to Avoid / 避坑提醒

- 颜色过深会破坏安静感
- 高亮速度太快会显得闪烁

## Practice Exercise / 动手练习

选产品介绍中的三句话，给每句加滚动触发的半透明渐变高亮，错开 150ms，观察阅读节奏。

---

Credits belong to [@lovishotherdays](https://x.com/lovishotherdays/status/2128958526152429798). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
