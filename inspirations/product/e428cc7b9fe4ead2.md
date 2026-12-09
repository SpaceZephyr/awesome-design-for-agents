---
id: "e428cc7b9fe4ead2"
title: "Onboarding Modal"
category: "Product"
category_zh: "产品"
creator: "@disarto_max"
source_url: "https://x.com/disarto_max/status/1982495605890105583"
poster: "https://media.spacedesign.art/media/e428cc7b9fe4ead2.jpg"
video: "https://media.spacedesign.art/media/e428cc7b9fe4ead2.mp4"
card_url: "https://spacedesign.art/card/inspiration/e428cc7b9fe4ead2"
tags: ["Onboarding modal", "Particle system", "Translucent glassmorphism", "Primary call-to-action", "Visual hierarchy", "Dark UI", "Outlined button", "Background grid"]
tags_zh: ["新手引导弹窗", "粒子系统", "半透明毛玻璃", "主行动按钮", "视觉层级", "深色界面", "描边按钮", "背景网格"]
---

# Onboarding Modal

> **Category**: Product (产品) · **Creator**: [@disarto_max](https://x.com/disarto_max) · [Original Post](https://x.com/disarto_max/status/1982495605890105583) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/e428cc7b9fe4ead2)

<p><a href="https://spacedesign.art/card/inspiration/e428cc7b9fe4ead2"><img src="https://media.spacedesign.art/media/e428cc7b9fe4ead2.jpg" alt="Onboarding Modal" width="720" /></a></p>

**Tags**: `Onboarding modal` `Particle system` `Translucent glassmorphism` `Primary call-to-action` `Visual hierarchy` `Dark UI` `Outlined button` `Background grid`
**标签**: `新手引导弹窗` `粒子系统` `半透明毛玻璃` `主行动按钮` `视觉层级` `深色界面` `描边按钮` `背景网格`

## Overview / 设计概览

暗黑链上新手引导弹窗，用粒子核心图形营造科技接入感。

## Prompt for AI Agents (English)

```text
Design a dark futuristic Web3 onboarding modal. Use an almost black #050505 background with thin grid lines and low-opacity gray square particles spreading from both sides. Place a centered modal around 720px wide with a translucent dark background, a 1px white border at 20% opacity, and subtle backdrop blur. The top area contains a rotating cube core made of small white square particles, separated from the content by a thin divider. Below it use a white heading, muted gray body copy, and a Learn more link. At the bottom place a outlined Back button on the left, outlined Skip and solid white Continue buttons with black text on the right. Use a clean sans-serif typeface, precise spacing, and a quiet high-tech atmosphere.
```

## Agent 复刻提示词（中文）

```text
设计一个暗黑科技风 Web3 onboarding modal。近黑背景 #050505，叠加细网格线和低透明度灰色小方点，左右有扩散的粒子纹理。中央放约 720px 宽弹窗，深色半透明背景、1px 20% 透明白描边、轻微背景模糊。弹窗上半部分放白色小方点组成的旋转立方体粒子核心，横向分隔线；下半部分放白色标题、灰色说明文字和 Learn more 链接。底部左侧 Back 描边按钮，右侧 Skip 描边按钮和 Continue 白底黑字按钮。使用无衬线字体，整体安静、精密、未来感。
```

## Design Highlights / 设计亮点

- **中心聚焦构图**: 弹窗居中，约占画面七成宽；上半图形、下半文案，横向分隔线明确，视线自然落到核心。
- **粒子立方图形**: 白色小方点组成旋转立方体，疏密模拟明暗，周围零散点扩散，像数据节点汇聚成核心。
- **克制黑白层级**: 近黑背景约 #050505，卡片为更深黑灰；白字标题、灰字说明，主按钮纯白，操作优先级清楚。
- **低干扰操作区**: Back 靠左，Skip 与 Continue 居右；次级按钮描边透明，主按钮白底黑字，间距宽松。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `Onboarding modal` | 新手引导弹窗 | 用户首次进入时介绍功能的居中浮层。 |
| `Particle system` | 粒子系统 | 用大量小点模拟图形、能量或数据集合。 |
| `Translucent glassmorphism` | 半透明毛玻璃 | 半透明底加模糊，让浮层和背景分离。 |
| `Primary call-to-action` | 主行动按钮 | 页面里最希望用户点击的高对比按钮。 |
| `Visual hierarchy` | 视觉层级 | 用大小、颜色和位置区分信息重要程度。 |
| `Dark UI` | 深色界面 | 以黑色或深灰为主的界面风格。 |
| `Outlined button` | 描边按钮 | 只有边框、没有实心填充的次级按钮。 |
| `Background grid` | 背景网格 | 细直线组成的坐标感背景结构。 |

## Techniques / 实现手法

- **Canvas 粒子系统**: 用 Canvas 或 Three.js 将立方体表面采样成数百个小方点，按深度调整点大小、密度和透明度。
- **CSS 半透明卡片**: 弹窗使用深色半透明底、1px 低透明白描边，可加 backdrop-filter: blur(20px)，圆角保持很小或为 0。
- **背景网格与散点**: 底层用细分割线和随机 4px 方点，透明度约 10% 到 35%，制造空间坐标感但不抢弹窗。
- **缓动入场动画**: 弹窗可从 scale(0.98)、opacity:0 入场，时长 300ms，使用 ease-out；粒子持续慢速旋转。

## Best Used For / 适用场景

- 钱包或链上账户连接成功后
- 开发者工具首次进入引导
- 高隐私安全产品的状态确认页

## Pitfalls to Avoid / 避坑提醒

- 粒子过亮过多，遮住正文和按钮
- 按钮样式差异不足，主次操作混淆
- 弹窗圆角、描边和字体风格不统一

## Practice Exercise / 动手练习

把你产品里的连接成功页改成暗黑弹窗：保留一句标题、三行说明，加一个低透明度几何图形，并明确一个主按钮。

---

Credits belong to [@disarto_max](https://x.com/disarto_max/status/1982495605890105583). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
