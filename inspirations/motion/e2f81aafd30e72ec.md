---
id: "e2f81aafd30e72ec"
title: "Tree-Line Sidebar Menu"
category: "Motion"
category_zh: "动效"
creator: "@ThatsPranav"
source_url: "https://x.com/ThatsPranav/status/2091478053025468727"
poster: "https://media.spacedesign.art/media/e2f81aafd30e72ec.jpg"
video: "https://media.spacedesign.art/media/e2f81aafd30e72ec.mp4"
card_url: "https://spacedesign.art/card/inspiration/e2f81aafd30e72ec"
tags: ["tree navigation", "connector line", "active state", "stroke draw-in", "easing", "visual hierarchy", "sans-serif typeface"]
tags_zh: ["树形导航", "引导线", "激活态", "描边生长", "缓动", "视觉层级", "无衬线字体"]
---

# Tree-Line Sidebar Menu

> **Category**: Motion (动效) · **Creator**: [@ThatsPranav](https://x.com/ThatsPranav) · [Original Post](https://x.com/ThatsPranav/status/2091478053025468727) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/e2f81aafd30e72ec)

<p><a href="https://spacedesign.art/card/inspiration/e2f81aafd30e72ec"><img src="https://media.spacedesign.art/media/e2f81aafd30e72ec.jpg" alt="Tree-Line Sidebar Menu" width="720" /></a></p>

**Tags**: `tree navigation` `connector line` `active state` `stroke draw-in` `easing` `visual hierarchy` `sans-serif typeface`
**标签**: `树形导航` `引导线` `激活态` `描边生长` `缓动` `视觉层级` `无衬线字体`

## Overview / 设计概览

树形线侧栏用细引导线串起层级，橙色描边高亮当前项，克制且清晰。

## Prompt for AI Agents (English)

```text
Create a minimal white sidebar menu. Use a 1px light-gray tree line on the left to connect parent and child items. Use sans-serif typography: black headings, dark-gray child items, and light-gray inactive sections. Highlight the active Send API group with an orange short vertical bar, rounded branch line, and send icon. On hover or click, smoothly draw the orange connector in about 240ms ease-out and slightly darken the label. Keep the layout airy with generous spacing.
```

## Agent 复刻提示词（中文）

```text
制作极简白色侧栏菜单，左侧用 1px 浅灰树形线连接父子项目。文字使用无衬线字体，主标题黑色，子项深灰，未激活模块浅灰。当前分组 Send API 用橙色短竖线、圆角折线和发送图标高亮。鼠标悬停或点击子项时，橙色线条用约 240ms ease-out 平滑延伸，文字轻微变深，整体留白宽松。
```

## Design Highlights / 设计亮点

- **树形引导线**: 左侧约 1px 浅灰竖线贯穿模块，子项用圆角折线连接，层级一眼能读懂。
- **单色焦点**: 全篇近黑白，仅当前分组使用橙色短竖线和折线，注意力集中在 Send API。
- **文字分级**: 主标题黑色粗实，子项深灰，未启用模块浅灰，靠颜色明度表达状态。
- **宽松节奏**: 项目纵向间距大，图标与文字基线对齐，留白充足，菜单显得轻盈安静。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `tree navigation` | 树形导航 | 用线条表现父子层级的菜单结构 |
| `connector line` | 引导线 | 连接相关菜单项的细线 |
| `active state` | 激活态 | 当前选中项目的视觉状态 |
| `stroke draw-in` | 描边生长 | 让线条像被画出来一样出现 |
| `easing` | 缓动 | 控制动画速度变化的曲线 |
| `visual hierarchy` | 视觉层级 | 用颜色大小区分信息重要度 |
| `sans-serif typeface` | 无衬线字体 | 笔画末端没有装饰脚的字体 |

## Techniques / 实现手法

- **SVG 路径连线**: 用 path 画竖线和圆角分支，普通态 #e5e5e5，激活态改橙色并做描边生长。
- **CSS 过渡**: 颜色、透明度和描边用 180 到 280ms ease-out，切换时柔和但不拖沓。
- **SVG stroke 动画**: 设置 stroke-dasharray 和 dashoffset，让橙色引导线从父节点滑到当前子项。

## Best Used For / 适用场景

- 开发者文档目录
- 后台功能分组导航
- API 产品设置页
- SaaS 功能导览

## Pitfalls to Avoid / 避坑提醒

- 颜色过多会削弱橙色焦点
- 层级线太粗会让界面显乱

## Practice Exercise / 动手练习

选现有侧栏，只保留一种强调色，给两级菜单加 1px 连接线，并为选中项加 240ms 颜色过渡。

---

Credits belong to [@ThatsPranav](https://x.com/ThatsPranav/status/2091478053025468727). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
