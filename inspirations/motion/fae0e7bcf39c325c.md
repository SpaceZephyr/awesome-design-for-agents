---
id: "fae0e7bcf39c325c"
title: "Liquid Chrome Stepper"
category: "Motion"
category_zh: "动效"
creator: "@BrettFromDJ"
source_url: "https://x.com/BrettFromDJ/status/2074924933918892124"
poster: "https://media.spacedesign.art/media/fae0e7bcf39c325c.jpg"
video: "https://media.spacedesign.art/media/fae0e7bcf39c325c.mp4"
card_url: "https://spacedesign.art/card/inspiration/fae0e7bcf39c325c"
tags: ["Stepper", "Liquid Chrome", "Frosted Glass", "Skeuomorphism", "Spring Animation", "Soft Shadow", "Visual Hierarchy", "Inner Shadow"]
tags_zh: ["步进器", "液态镀铬", "磨砂玻璃", "拟物质感", "弹簧动画", "柔和投影", "视觉层级", "内阴影"]
---

# Liquid Chrome Stepper

> **Category**: Motion (动效) · **Creator**: [@BrettFromDJ](https://x.com/BrettFromDJ) · [Original Post](https://x.com/BrettFromDJ/status/2074924933918892124) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/fae0e7bcf39c325c)

<p><a href="https://spacedesign.art/card/inspiration/fae0e7bcf39c325c"><img src="https://media.spacedesign.art/media/fae0e7bcf39c325c.jpg" alt="Liquid Chrome Stepper" width="720" /></a></p>

**Tags**: `Stepper` `Liquid Chrome` `Frosted Glass` `Skeuomorphism` `Spring Animation` `Soft Shadow` `Visual Hierarchy` `Inner Shadow`
**标签**: `步进器` `液态镀铬` `磨砂玻璃` `拟物质感` `弹簧动画` `柔和投影` `视觉层级` `内阴影`

## Overview / 设计概览

灰白玻璃步进器，用镀铬高光按钮把加减操作做出精致液态金属感。

## Prompt for AI Agents (English)

```text
Create a milky-white rounded glass stepper card on a light gray background. At the top, show light gray text Credits on the left and bold black $300 on the right. Below, arrange three sections horizontally: a translucent glass minus button, the black text 2k in the center, and a liquid chrome plus button with large rounded corners, reflective silver border, gray glass gradient fill, and soft shadows. Add a subtle spring scale tap animation. Keep the plus button bright and the minus button muted.
```

## Agent 复刻提示词（中文）

```text
制作一个浅灰背景中的奶白色圆角玻璃步进器卡片。卡片内上方左侧放浅灰色 Credits，右侧放黑色 $30.00。下方横向排列三个区域：左侧半透明玻璃减号按钮，中间显示黑色 2k，右侧是液态镀铬加号按钮，大圆角、银白高反射描边、玻璃灰内部渐变、柔和投影。点击时有轻微缩放和弹簧回弹，加号保持最亮，减号弱化。
```

## Design Highlights / 设计亮点

- **克制灰白层级**: 浅灰背景衬托奶白卡片，左上 Credits 用浅灰弱化，右上价格用黑色加粗突出。
- **三段式步进布局**: 减号、2k 数量、加号横向等距排列；按钮大圆角，视觉重心稳定且易点按。
- **液态镀铬质感**: 加号按钮边缘有银白高光、暗部反射和柔和投影，中间呈轻微玻璃灰渐变。
- **状态对比明确**: 减号按钮低对比，像未激活；加号按钮高亮，像当前可执行的主动作。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `Stepper` | 步进器 | 用加减按钮调整数量的控件。 |
| `Liquid Chrome` | 液态镀铬 | 像流动银色金属的高光反射质感。 |
| `Frosted Glass` | 磨砂玻璃 | 半透明并带背景模糊的表面。 |
| `Skeuomorphism` | 拟物质感 | 模拟真实材质、光影和厚度。 |
| `Spring Animation` | 弹簧动画 | 带回弹感的物理式运动。 |
| `Soft Shadow` | 柔和投影 | 边缘模糊、透明度低的阴影。 |
| `Visual Hierarchy` | 视觉层级 | 用大小、颜色、明暗区分主次。 |
| `Inner Shadow` | 内阴影 | 落在元素内部的高光或暗边。 |

## Techniques / 实现手法

- **CSS backdrop-filter**: 卡片和加号按钮使用半透明白底，配合 blur(24px 到 30px)，形成磨砂玻璃层次。
- **多层渐变描边**: 镀铬边框用 inset box-shadow 加线性渐变模拟，亮边近似 #ffffff，暗边近似 #8f9699。
- **弹簧交互动效**: 推测点击时 scale 从 1 到 0.94 再回弹，时长 280ms 到 400ms，使用 spring 或 cubic-bezier。
- **柔和投影系统**: 卡片使用大范围低透明度灰影；主按钮叠加贴近的小阴影，制造悬浮和金属厚度。

## Best Used For / 适用场景

- 积分或代币购买数量选择
- 会员套餐加购控件
- 购物车小额数量调整

## Pitfalls to Avoid / 避坑提醒

- 金属高光过满会显得廉价刺眼
- 两个按钮同等高亮会丢失主次
- 模糊和阴影过重会拖慢低端设备

## Practice Exercise / 动手练习

把现有数量步进器改成灰白玻璃风，给加号加镀铬描边、柔和投影和 300ms 回弹，再弱化减号。

---

Credits belong to [@BrettFromDJ](https://x.com/BrettFromDJ/status/2074924933918892124). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
