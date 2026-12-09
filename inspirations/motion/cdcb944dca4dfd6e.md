---
id: "cdcb944dca4dfd6e"
title: "Box-Shadow Push Buttons"
category: "Motion"
category_zh: "动效"
creator: "@iampetrknoll"
source_url: "https://x.com/iampetrknoll/status/1888904836516663529"
poster: "https://media.spacedesign.art/media/cdcb944dca4dfd6e.jpg"
video: "https://media.spacedesign.art/media/cdcb944dca4dfd6e.mp4"
card_url: "https://spacedesign.art/card/inspiration/cdcb944dca4dfd6e"
tags: ["box-shadow", "skeuomorphism", "pill button", "inner shadow", "drop shadow", "active state", "easing", "transform translate", "sans-serif"]
tags_zh: ["盒阴影", "拟物设计", "胶囊按钮", "内阴影", "外投影", "按压态", "缓动", "位移变换", "无衬线字体"]
---

# Box-Shadow Push Buttons

> **Category**: Motion (动效) · **Creator**: [@iampetrknoll](https://x.com/iampetrknoll) · [Original Post](https://x.com/iampetrknoll/status/1888904836516663529) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/cdcb944dca4dfd6e)

<p><a href="https://spacedesign.art/card/inspiration/cdcb944dca4dfd6e"><img src="https://media.spacedesign.art/media/cdcb944dca4dfd6e.jpg" alt="Box-Shadow Push Buttons" width="720" /></a></p>

**Tags**: `box-shadow` `skeuomorphism` `pill button` `inner shadow` `drop shadow` `active state` `easing` `transform translate` `sans-serif`
**标签**: `盒阴影` `拟物设计` `胶囊按钮` `内阴影` `外投影` `按压态` `缓动` `位移变换` `无衬线字体`

## Overview / 设计概览

一颗拟物白按钮，靠多层阴影做出可按压的真实凸起。

## Prompt for AI Agents (English)

```text
Create a centered skeuomorphic pill button on a light gray #e2e2e2 background. The button is near-white #f2f2f2 with border-radius equal to half its height. Place the dark gray sans-serif text Push in the center. Use layered box-shadows: a subtle white inner highlight on top, gray inner shadow on the bottom, and a soft dark gray drop shadow to make it physically raised. On press, move the button down by 3px, shorten the outer shadow, deepen the inner shadow, and animate with natural easing over 150ms, then gently release back.
```

## Agent 复刻提示词（中文）

```text
制作一个居中的拟物胶囊按钮，背景为浅灰 #e2e2e2，按钮为近白色 #f2f2f2，圆角等于高度一半。按钮中央放置深灰色无衬线文字 Push。使用多层 box-shadow：顶部细微白色内高光、底部灰色内阴影、外围柔和深灰投影，表现实体凸起。鼠标按下时按钮向下移动 3px，外阴影缩短，内阴影加深，150ms 内用自然缓动完成，松开后轻柔回弹。
```

## Design Highlights / 设计亮点

- **立体凸起**: 胶囊按钮居中，顶部受光、底部偏暗，外圈有柔和投影，像真实嵌在浅灰墙面上的实体键。
- **克制配色**: 背景约 #e2e2e2，按钮约 #f2f2f2，文字深灰近黑，只用明暗差塑造体积，画面干净。
- **清晰文字**: Push 使用无衬线常规字重，字距自然，位于按钮几何中心，字号约占按钮高度三分之一。
- **柔和边缘**: 胶囊圆角约为高度一半，边缘有细微暗线和高光，过渡不生硬，增强塑料或陶瓷质感。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `box-shadow` | 盒阴影 | 给元素加外投影或内阴影的 CSS 属性。 |
| `skeuomorphism` | 拟物设计 | 模仿真实物体材质、光影和按压感。 |
| `pill button` | 胶囊按钮 | 圆角等于高度一半的长圆形按钮。 |
| `inner shadow` | 内阴影 | 画在元素内部的阴影，用于表现凹陷。 |
| `drop shadow` | 外投影 | 元素投到背景上的柔和影子。 |
| `active state` | 按压态 | 用户按下按钮还没松开时的状态。 |
| `easing` | 缓动 | 控制动画速度变化，让动作更自然。 |
| `transform translate` | 位移变换 | 让元素在画面中上下左右移动。 |
| `sans-serif` | 无衬线字体 | 笔画末端没有装饰小脚的字体。 |

## Techniques / 实现手法

- **CSS box-shadow**: 用多层阴影模拟结构：顶部浅色内阴影、底部深色内阴影，外层加大模糊投影，做出厚度。
- **按压交互动画**: active 时位移约 2 到 4px，并把外阴影减弱、内阴影加深；过渡约 120 到 180ms。
- **缓动函数**: 可使用 cubic-bezier(.2,.8,.2,1)，按下迅速、回弹轻微，模拟实体按键阻尼。
- **CSS transition**: 同时过渡 transform 和 box-shadow，让位置和光影一起变化，避免只移动按钮造成假浮起。

## Best Used For / 适用场景

- 主要操作按钮
- 游戏界面按键
- 硬件控制台页面

## Pitfalls to Avoid / 避坑提醒

- 阴影过重会显得脏和笨重
- 只改颜色不改变光影会缺少按压感

## Practice Exercise / 动手练习

把产品主按钮改成胶囊形，加入外投影和内高光，再做 150ms 按压缩放或位移动画。

---

Credits belong to [@iampetrknoll](https://x.com/iampetrknoll/status/1888904836516663529). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
