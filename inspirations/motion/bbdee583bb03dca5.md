---
id: "bbdee583bb03dca5"
title: "Notebook Highlighter Tools"
category: "Motion"
category_zh: "动效"
creator: "@JaceThings"
source_url: "https://x.com/JaceThings/status/2064695301521199463"
poster: "https://media.spacedesign.art/media/bbdee583bb03dca5.jpg"
video: "https://media.spacedesign.art/media/bbdee583bb03dca5.mp4"
card_url: "https://spacedesign.art/card/inspiration/bbdee583bb03dca5"
tags: ["backdrop blur", "text selection range", "translucent highlight", "hand-drawn edge", "easing", "pointer events", "floating card", "skeuomorphic interaction"]
tags_zh: ["背景模糊", "文本选区", "半透明高亮", "手绘边缘", "缓动", "指针事件", "悬浮卡片", "拟物交互"]
---

# Notebook Highlighter Tools

> **Category**: Motion (动效) · **Creator**: [@JaceThings](https://x.com/JaceThings) · [Original Post](https://x.com/JaceThings/status/2064695301521199463) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/bbdee583bb03dca5)

<p><a href="https://spacedesign.art/card/inspiration/bbdee583bb03dca5"><img src="https://media.spacedesign.art/media/bbdee583bb03dca5.jpg" alt="Notebook Highlighter Tools" width="720" /></a></p>

**Tags**: `backdrop blur` `text selection range` `translucent highlight` `hand-drawn edge` `easing` `pointer events` `floating card` `skeuomorphic interaction`
**标签**: `背景模糊` `文本选区` `半透明高亮` `手绘边缘` `缓动` `指针事件` `悬浮卡片` `拟物交互`

## Overview / 设计概览

笔记本荧光笔工具，用拟物高亮动效把划线阅读做得自然顺手

## Prompt for AI Agents (English)

```text
Create a notebook highlighter interaction. Use a muted vintage painting as the background, with a warm white paper card centered, about 24px border radius, soft shadow, and a 20px backdrop blur. Inside the card, place a title and several lines of body text on the left, using dark gray sans-serif type with generous line height. When the user presses and drags over text, a translucent fluorescent highlight follows the selection and wipes from left to right with a subtle hand-drawn edge in about 250ms. Support yellow, pink, and green highlighters, and keep the annotation after release.
```

## Agent 复刻提示词（中文）

```text
做一个笔记本荧光笔标注动效。背景是低饱和复古油画，中央放一张米白色纸张卡片，圆角约24px，带轻阴影和20px背景模糊。卡片内左侧排版标题和多行正文，深灰无衬线字体，宽松行距。用户按住拖动文字时，半透明荧光黄色块跟随选区从左向右铺开，边缘略像手绘，约250ms完成；支持黄、粉、绿三种笔，松开后保留标注。
```

## Design Highlights / 设计亮点

- **纸张悬浮层次**: 米白纸页以大圆角卡片浮在复古油画背景上，四周留约 3% 边距，阴影很轻，焦点集中。
- **低干扰排版**: 标题用深灰色无衬线字体，正文行距宽松，文字对比度低，像真实笔记纸，阅读不刺眼。
- **荧光笔隐喻**: 高亮以半透明色块覆盖文字，边缘保留手绘感，颜色轻于文字，模拟真实荧光笔涂画。
- **渐进反馈**: 推测拖动时笔迹跟随光标，从左到右轻微铺开，结束后色块稳定停留，操作结果明确。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `backdrop blur` | 背景模糊 | 让元素后面的内容变模糊，形成玻璃层次。 |
| `text selection range` | 文本选区 | 记录用户从哪个字开始选到哪个字结束。 |
| `translucent highlight` | 半透明高亮 | 用透明彩色块盖住文字，但仍能看清文字。 |
| `hand-drawn edge` | 手绘边缘 | 线条边缘轻微不齐，像真人用笔涂出来。 |
| `easing` | 缓动 | 控制动画快慢变化，让动作更自然。 |
| `pointer events` | 指针事件 | 统一处理鼠标、触摸板和触屏的按压拖动。 |
| `floating card` | 悬浮卡片 | 用圆角、阴影和留白让主面板脱离背景。 |
| `skeuomorphic interaction` | 拟物交互 | 把现实工具的用法搬到界面里。 |

## Techniques / 实现手法

- **CSS backdrop-filter**: 卡片可用 background: rgba(255,255,248,.92)，backdrop-filter: blur(20px)，圆角大致 24px。
- **指针选区跟踪**: 监听 pointerdown、move、up，记录起止文本位置，用 Range.getBoundingClientRect 生成高亮矩形。
- **手绘路径动画**: 用 SVG path 或 Lottie 做笔迹，clip-path inset 从 0% 到 100% 展开，时长约 250ms，缓动 ease-out。
- **半透明标记层**: 高亮层使用黄、粉、绿等 25% 到 40% 透明度，pointer-events 关闭，避免遮挡文字选择。

## Best Used For / 适用场景

- 电子书阅读标注重点
- 在线文档协作评论
- 学习资料错题摘录

## Pitfalls to Avoid / 避坑提醒

- 高亮颜色过深导致文字难辨认
- 标记层拦截点击，影响再次编辑
- 动画过长拖慢连续标注节奏

## Practice Exercise / 动手练习

选一段产品文案，用网页实现三种半透明高亮，给拖动选区加250ms展开动画，并测试取消标注。

---

Credits belong to [@JaceThings](https://x.com/JaceThings/status/2064695301521199463). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
