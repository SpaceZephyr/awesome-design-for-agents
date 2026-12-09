---
id: "523baef8f893eebb"
title: "Aurora Shader Transition Hero"
category: "Web"
category_zh: "网页"
creator: "@saintdsgn"
source_url: "https://x.com/saintdsgn/status/2122389933327524262"
poster: "https://media.spacedesign.art/media/523baef8f893eebb.jpg"
video: "https://media.spacedesign.art/media/523baef8f893eebb.mp4"
card_url: "https://spacedesign.art/card/inspiration/523baef8f893eebb"
tags: ["shader transition", "aurora effect", "noise texture", "pill button", "staggered layout", "slight rotation", "soft shadow", "easing curve"]
tags_zh: ["着色器过渡", "极光效果", "噪声纹理", "胶囊按钮", "错层排版", "微倾斜", "柔和阴影", "缓动曲线"]
---

# Aurora Shader Transition Hero

> **Category**: Web (网页) · **Creator**: [@saintdsgn](https://x.com/saintdsgn) · [Original Post](https://x.com/saintdsgn/status/2122389933327524262) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/523baef8f893eebb)

<p><a href="https://spacedesign.art/card/inspiration/523baef8f893eebb"><img src="https://media.spacedesign.art/media/523baef8f893eebb.jpg" alt="Aurora Shader Transition Hero" width="720" /></a></p>

**Tags**: `shader transition` `aurora effect` `noise texture` `pill button` `staggered layout` `slight rotation` `soft shadow` `easing curve`
**标签**: `着色器过渡` `极光效果` `噪声纹理` `胶囊按钮` `错层排版` `微倾斜` `柔和阴影` `缓动曲线`

## Overview / 设计概览

极简首屏用两段错斜文字制造动态张力，按钮悬浮留白收束视觉

## Prompt for AI Agents (English)

```text
Create a minimalist web hero section on an off-white #f4f4f2 background. Place two paragraphs of dark gray monospace-style placeholder text slightly right of center, each about 620px wide with 1.55 line height. Keep the first paragraph straight, rotate the second about 2 degrees clockwise and move it lower. Add a short light-gray vertical line at the top center. At the bottom center, place a white pill button labeled BUTTON, 18px bold uppercase, 36px border radius, with a soft subtle shadow. Add an Aurora shader transition with slow flowing noise light, gentle movement and fade-in, using smooth easing.
```

## Agent 复刻提示词（中文）

```text
做一个极简网页首屏，米白背景 #f4f4f2，中央偏右放两段深灰等宽风格占位文本，文本宽约620px，行距1.55。第一段水平，第二段向右倾斜约2度并下移。顶部中央有一根很短的浅灰竖线。底部居中放白色胶囊按钮，写 BUTTON，字号18px，加粗大写，圆角36px，带很淡的柔和阴影。加入 Aurora shader 光影过渡，噪声流光缓慢扫过，元素轻微位移和淡入，缓动柔和。
```

## Design Highlights / 设计亮点

- **错位排版**: 两段等宽占位文上下排列，下段向右微倾约2度，形成轻微滑动和层次
- **大留白构图**: 内容集中在画面中右部，顶部一根细竖线作锚点，底部大按钮平衡重心
- **克制配色**: 米白背景约 #f4f4f2，深灰文字约 #26262a，无装饰色，靠明暗拉开层级
- **柔和按钮**: 白色胶囊按钮带柔和投影，全大写无衬线字，宽约180px，高约72px

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `shader transition` | 着色器过渡 | 用 GPU 代码生成光影，让画面平滑切换 |
| `aurora effect` | 极光效果 | 像极光一样缓慢流动的彩色或灰白光影 |
| `noise texture` | 噪声纹理 | 用随机颗粒制造自然不规则的变化 |
| `pill button` | 胶囊按钮 | 两端完全圆角、形状像胶囊的按钮 |
| `staggered layout` | 错层排版 | 让内容错开角度或位置，形成节奏感 |
| `slight rotation` | 微倾斜 | 只转一两度，制造轻松但不混乱的感觉 |
| `soft shadow` | 柔和阴影 | 模糊范围大、颜色淡，像轻轻浮起来 |
| `easing curve` | 缓动曲线 | 控制动画快慢变化，让运动更自然 |

## Techniques / 实现手法

- **CSS Transform 倾斜**: 第二段文本用 transform: rotate(2deg) translateY(约20px)，配合 transform-origin: left center
- **Shader 过渡**: 推测用 WebGL 片元着色器，以噪声或流光遮罩驱动文字、背景切换，时长约0.8到1.2秒
- **缓动动画**: 位移和透明度采用 cubic-bezier(0.22,1,0.36,1)，前快后柔，避免机械匀速
- **柔和投影**: 按钮使用 box-shadow: 0 18px 40px rgba(0,0,0,0.08)，圆角约36px，背景纯白

## Best Used For / 适用场景

- 创意工作室官网首屏
- 新品发布概念页
- 设计师作品集开场

## Pitfalls to Avoid / 避坑提醒

- 倾斜角度过大，文字会难读
- 光影过亮过彩，破坏极简感

## Practice Exercise / 动手练习

把自己产品的两段核心文案放进页面，一段水平，一段旋转2度，底部加胶囊按钮和0.8秒淡入。

---

Credits belong to [@saintdsgn](https://x.com/saintdsgn/status/2122389933327524262). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
