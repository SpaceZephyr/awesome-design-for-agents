---
id: "baa2fd4ef8d7f1ac"
title: "Anchored Dot Filter Nav"
category: "Motion"
category_zh: "动效"
creator: "@iampetrknoll"
source_url: "https://x.com/iampetrknoll/status/2033662131598500104"
poster: "https://media.spacedesign.art/media/baa2fd4ef8d7f1ac.jpg"
video: "https://media.spacedesign.art/media/baa2fd4ef8d7f1ac.mp4"
card_url: "https://spacedesign.art/card/inspiration/baa2fd4ef8d7f1ac"
tags: ["anchored indicator", "filter navigation", "shared element", "ease-out curve", "color interpolation", "sans-serif typeface", "font-weight hierarchy", "horizontal tab bar"]
tags_zh: ["锚点指示器", "筛选导航", "共享元素", "缓出曲线", "颜色插值", "无衬线字体", "字重层级", "横向标签栏"]
---

# Anchored Dot Filter Nav

> **Category**: Motion (动效) · **Creator**: [@iampetrknoll](https://x.com/iampetrknoll) · [Original Post](https://x.com/iampetrknoll/status/2033662131598500104) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/baa2fd4ef8d7f1ac)

<p><a href="https://spacedesign.art/card/inspiration/baa2fd4ef8d7f1ac"><img src="https://media.spacedesign.art/media/baa2fd4ef8d7f1ac.jpg" alt="Anchored Dot Filter Nav" width="720" /></a></p>

**Tags**: `anchored indicator` `filter navigation` `shared element` `ease-out curve` `color interpolation` `sans-serif typeface` `font-weight hierarchy` `horizontal tab bar`
**标签**: `锚点指示器` `筛选导航` `共享元素` `缓出曲线` `颜色插值` `无衬线字体` `字重层级` `横向标签栏`

## Overview / 设计概览

用一颗固定黑点串联分类切换，极简标签栏靠动效讲清选中关系

## Prompt for AI Agents (English)

```text
Create a minimalist horizontal filter nav on a pure white background with All, Design, Engineering, Product, and Research. Use a large modern sans-serif typeface. Inactive labels are medium gray #8A8A8A and the active label is near black #111. Show a solid black circular anchor dot. On click, the dot smoothly slides to the left of the selected label while the old label fades to gray and the new label darkens. Use a soft ease-out around 280ms with generous whitespace.
```

## Agent 复刻提示词（中文）

```text
制作一个极简横向分类导航，纯白背景，包含 All、Design、Engineering、Product、Research。使用大号现代无衬线字体，未选中文字为中灰 #8A8A8A，选中文字近黑 #111。左侧显示一颗纯黑圆形锚点。点击分类时，黑圆平滑滑动到新标签左侧，原文字淡出变灰，新文字加深；动画 280ms，使用轻微缓出，整体留白充足。
```

## Design Highlights / 设计亮点

- **锚点指示**: 黑色圆点始终固定在左侧，只让文字承担标签变化，选中关系一眼可辨。
- **克制配色**: 纯白底配近黑选中项，未选项用中灰，层级清楚，没有边框和底色干扰。
- **宽松节奏**: 横向标签间距很大，文字左基线对齐，圆点与文字约 8px 到 12px，呼吸感强。
- **文字状态**: 选中文字颜色加深并加粗或字重略增，未选中保持浅灰，状态变化轻但明确。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `anchored indicator` | 锚点指示器 | 用固定或滑动的点标记当前选项 |
| `filter navigation` | 筛选导航 | 用来切换内容分类的一排选项 |
| `shared element` | 共享元素 | 同一个视觉元素在不同位置间过渡 |
| `ease-out curve` | 缓出曲线 | 动画开始快、结束慢，更稳更顺 |
| `color interpolation` | 颜色插值 | 让颜色从旧值平滑过渡到新值 |
| `sans-serif typeface` | 无衬线字体 | 笔画末端没有装饰小脚的字体 |
| `font-weight hierarchy` | 字重层级 | 用粗细不同区分重点和普通信息 |
| `horizontal tab bar` | 横向标签栏 | 多个选项沿水平方向排列的导航 |

## Techniques / 实现手法

- **FLIP 位移动画**: 记录标签切换前后位置，用 transform 做 240ms 到 360ms 位移，配合 cubic-bezier(0.2,0.8,0.2,1)。
- **共享圆点过渡**: 圆点使用共享元素或绝对定位层，沿水平方向移动到当前标签左侧，尺寸可保持 18px 到 24px。
- **文字颜色插值**: 点击后字色从 #8A8A8A 过渡到 #111111，时长约 200ms，字重变化建议用透明度双层避免抖动。
- **无衬线字体**: 采用中性 Grotesque 字体，字号约 36px 到 44px，字重 400 到 500，字距保持默认或略紧。

## Best Used For / 适用场景

- 作品集分类筛选
- 文章主题切换
- 团队职能浏览

## Pitfalls to Avoid / 避坑提醒

- 圆点跳动过快或加明显弹性
- 标签太多导致间距和对齐混乱

## Practice Exercise / 动手练习

把自己产品的 4 到 5 个分类改成横排，加一个黑圆点，用 280ms 缓出完成切换。

---

Credits belong to [@iampetrknoll](https://x.com/iampetrknoll/status/2033662131598500104). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
