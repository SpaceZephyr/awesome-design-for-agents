---
id: "d6cd0a24bee8b7d4"
title: "Gallery 24 Editorial Grid"
category: "Web"
category_zh: "网页"
creator: "@rronberishagrit"
source_url: "https://x.com/rronberishagrit/status/2123766778325016827"
poster: "https://media.spacedesign.art/media/d6cd0a24bee8b7d4.jpg"
video: "https://media.spacedesign.art/media/d6cd0a24bee8b7d4.mp4"
card_url: "https://spacedesign.art/card/inspiration/d6cd0a24bee8b7d4"
tags: ["Editorial Layout", "Offset Grid", "Layering", "Oversized Typography", "Serif Italic", "Monospace Font", "Neutral Palette", "Visual Hierarchy"]
tags_zh: ["编辑式排版", "错位网格", "叠层设计", "超大字标题", "衬线斜体", "等宽字体", "中性配色", "视觉层级"]
---

# Gallery 24 Editorial Grid

> **Category**: Web (网页) · **Creator**: [@rronberishagrit](https://x.com/rronberishagrit) · [Original Post](https://x.com/rronberishagrit/status/2123766778325016827) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/d6cd0a24bee8b7d4)

<p><a href="https://spacedesign.art/card/inspiration/d6cd0a24bee8b7d4"><img src="https://media.spacedesign.art/media/d6cd0a24bee8b7d4.jpg" alt="Gallery 24 Editorial Grid" width="720" /></a></p>

**Tags**: `Editorial Layout` `Offset Grid` `Layering` `Oversized Typography` `Serif Italic` `Monospace Font` `Neutral Palette` `Visual Hierarchy`
**标签**: `编辑式排版` `错位网格` `叠层设计` `超大字标题` `衬线斜体` `等宽字体` `中性配色` `视觉层级`

## Overview / 设计概览

画廊编辑风双栏卡片，叠加错位与超大字体形成高级感

## Prompt for AI Agents (English)

```text
Create an editorial gallery webpage on a light gray #d8d8d8 background. Place two offset vertical white cards in the center. The left card has three equal images with numbers at the top, serif italic navigation below, and an oversized black GALLERY wordmark at the bottom. The right card contains a large fashion artwork photo, PREV / NEXT controls, a title, and a small artist image. Overlay a black-and-white rock photograph at the bottom so it partially covers both cards. Use monospace sans-serif and high-contrast serif typography with generous whitespace. On scroll, move the two cards at slightly different speeds with a smooth 700ms cubic-bezier transition.
```

## Agent 复刻提示词（中文）

```text
制作一个画廊杂志风网页。背景用浅灰色 #d8d8d8，画面中心放两张错位的白色竖版卡片，左侧卡片顶部是三张等分图片和编号，下面是衬线斜体导航，底部放超粗黑色 GALLERY 大字；右侧卡片放大幅时尚艺术品照片，下面是 PREV / NEXT、标题和艺术家小图。底部叠加一块黑白岩石照片，压住两张卡片。字体使用等宽无衬线和高对比衬线体，留白充足。滚动时两张卡片以不同速度轻微错位移动，过渡 700ms，缓动自然。
```

## Design Highlights / 设计亮点

- **错位拼贴构图**: 两张白卡左右错开，底部岩石图片压过卡片，形成前后层级和编辑杂志感
- **克制中性配色**: 浅灰背景、纯白卡片、黑白图片，只让少量红色图片跳出来，整体安静高级
- **字体强弱对比**: 顶部小号等宽字，导航用衬线斜体，底部用接近卡片宽度的超粗 GALLERY
- **图文网格秩序**: 左卡三张图等分，编号紧贴图片；右卡大图、操作文字、人物小图按垂直网格排布

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `Editorial Layout` | 编辑式排版 | 像杂志一样组织图片、标题和留白 |
| `Offset Grid` | 错位网格 | 模块不整齐对齐，靠偏移制造节奏 |
| `Layering` | 叠层设计 | 让图片和卡片互相遮挡，分出前后 |
| `Oversized Typography` | 超大字标题 | 用极大字号把标题当成视觉图形 |
| `Serif Italic` | 衬线斜体 | 带脚装饰并向右倾斜的文艺字体 |
| `Monospace Font` | 等宽字体 | 每个字符占同样宽度，标签感强 |
| `Neutral Palette` | 中性配色 | 以灰、白、黑为主，减少颜色干扰 |
| `Visual Hierarchy` | 视觉层级 | 通过大小、位置、颜色排出阅读顺序 |

## Techniques / 实现手法

- **CSS Grid 双栏布局**: 外层用 grid 或两列 flex，左卡约 38% 宽，右卡约 34% 宽，设置不同纵向偏移
- **绝对定位叠层**: 岩石图用 position:absolute 放底部，z-index 高于卡片；卡片保持白底和 8px 内边距
- **裁剪大字排版**: 底部标题用 900 字重、字距收紧，字号约为卡片宽的 24%，允许贴近边缘形成裁切感
- **滚动交互动效**: 推测滚动时卡片分别 translate 上下移动，时长 600ms 到 900ms，使用 cubic-bezier 缓动

## Best Used For / 适用场景

- 艺术展览落地页
- 时尚品牌专题页
- 作品集网站首页

## Pitfalls to Avoid / 避坑提醒

- 元素太多会破坏留白和高级感
- 彩色装饰过强会削弱黑白调性

## Practice Exercise / 动手练习

把自己产品的三张内容图做成双栏白卡，加编号、超大标题和一块底部叠图，只保留黑白灰。

---

Credits belong to [@rronberishagrit](https://x.com/rronberishagrit/status/2123766778325016827). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
