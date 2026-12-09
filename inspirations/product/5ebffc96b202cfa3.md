---
id: "5ebffc96b202cfa3"
title: "Fun FAQ Interaction"
category: "Product"
category_zh: "产品"
creator: "@AdityaSur11"
source_url: "https://x.com/AdityaSur11/status/2129433149054808121"
poster: "https://media.spacedesign.art/media/5ebffc96b202cfa3.jpg"
video: "https://media.spacedesign.art/media/5ebffc96b202cfa3.mp4"
card_url: "https://spacedesign.art/card/inspiration/5ebffc96b202cfa3"
tags: ["Accordion", "Collapse panel", "Chevron icon", "Rounded card", "Neutral color", "Height transition", "Visual hierarchy", "FAQ"]
tags_zh: ["手风琴", "折叠面板", "箭头图标", "圆角卡片", "中性色", "高度过渡", "视觉层级", "常见问题"]
---

# Fun FAQ Interaction

> **Category**: Product (产品) · **Creator**: [@AdityaSur11](https://x.com/AdityaSur11) · [Original Post](https://x.com/AdityaSur11/status/2129433149054808121) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/5ebffc96b202cfa3)

<p><a href="https://spacedesign.art/card/inspiration/5ebffc96b202cfa3"><img src="https://media.spacedesign.art/media/5ebffc96b202cfa3.jpg" alt="Fun FAQ Interaction" width="720" /></a></p>

**Tags**: `Accordion` `Collapse panel` `Chevron icon` `Rounded card` `Neutral color` `Height transition` `Visual hierarchy` `FAQ`
**标签**: `手风琴` `折叠面板` `箭头图标` `圆角卡片` `中性色` `高度过渡` `视觉层级` `常见问题`

## Overview / 设计概览

极简手风琴 FAQ，展开项用浅灰底与上箭头清晰区分，干净克制。

## Prompt for AI Agents (English)

```text
Create a minimalist FAQ accordion on a white page. Stack five large rounded cards with light gray borders. The first item is expanded, with a very light gray answer area, near-black question text, medium-gray body text, and a thin chevron on the right pointing up when open and down when closed. Add smooth 240ms height and opacity transitions.
```

## Agent 复刻提示词（中文）

```text
制作一个极简 FAQ 手风琴组件，白色页面，5 个纵向排列的大圆角卡片，浅灰描边。第一项展开，内部答案区为极浅灰底，问题近黑、正文中灰，右侧使用细线 chevron，展开时向上，闭合时向下。加入 240ms 平滑高度、透明度过渡。
```

## Design Highlights / 设计亮点

- **状态分层**: 展开卡片内部用极浅灰底，闭合项保持白底，只靠底色和箭头方向区分状态。
- **圆角卡片秩序**: 卡片大致 24px 到 28px 圆角，描边很浅，纵向等距排列，整体轻盈统一。
- **文字层级**: 问题用近黑色，正文用中灰色；字号和行距舒展，信息主次明确但不生硬。
- **低干扰图标**: 右侧仅放细线 chevron，箭头随展开翻转，视觉负担小，操作位置稳定。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `Accordion` | 手风琴 | 点击标题展开或收起内容的组件。 |
| `Collapse panel` | 折叠面板 | 把详细内容藏起来的容器。 |
| `Chevron icon` | 箭头图标 | 表示展开方向的 V 形小图标。 |
| `Rounded card` | 圆角卡片 | 边角圆润的独立内容块。 |
| `Neutral color` | 中性色 | 黑白灰这类低彩色倾向颜色。 |
| `Height transition` | 高度过渡 | 让容器高度变化连续出现。 |
| `Visual hierarchy` | 视觉层级 | 用颜色和大小区分信息主次。 |
| `FAQ` | 常见问题 | 集中回答用户高频疑问的区域。 |

## Techniques / 实现手法

- **手风琴组件**: 用 details/summary 或 React 状态控制单条展开；同一时间可只保留一个打开项。
- **高度过渡**: 展开内容从 height:0、opacity:0 过渡到自适应高度，时长约 240 到 320ms，配 ease。
- **箭头旋转**: chevron 使用 transform: rotate(180deg)，过渡约 200ms；边框色用浅灰或中性灰。

## Best Used For / 适用场景

- 官网帮助与计费说明
- 产品设置页常见问题
- 落地页价格方案答疑

## Pitfalls to Avoid / 避坑提醒

- 展开动画太长会显得拖沓
- 描边和底色过重会破坏轻盈感

## Practice Exercise / 动手练习

把自己产品的 5 个高频问题做成同款列表，只保留问题、答案和 chevron，并测试 240ms 动画。

---

Credits belong to [@AdityaSur11](https://x.com/AdityaSur11/status/2129433149054808121). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
