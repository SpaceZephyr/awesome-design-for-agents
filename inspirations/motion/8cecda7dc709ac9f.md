---
id: "8cecda7dc709ac9f"
title: "Flick-to-Trash Delete"
category: "Motion"
category_zh: "动效"
creator: "@nilseller"
source_url: "https://x.com/nilseller/status/2077423947004641474"
poster: "https://media.spacedesign.art/media/8cecda7dc709ac9f.jpg"
video: "https://media.spacedesign.art/media/8cecda7dc709ac9f.mp4"
card_url: "https://spacedesign.art/card/inspiration/8cecda7dc709ac9f"
tags: ["flick gesture", "projectile motion", "spring animation", "drag interaction", "hit detection", "skeuomorphic icon", "grayscale UI", "soft shadow"]
tags_zh: ["滑动投掷", "抛物线运动", "弹簧动画", "拖拽交互", "命中判定", "拟物图标", "灰度界面", "柔和投影"]
---

# Flick-to-Trash Delete

> **Category**: Motion (动效) · **Creator**: [@nilseller](https://x.com/nilseller) · [Original Post](https://x.com/nilseller/status/2077423947004641474) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/8cecda7dc709ac9f)

<p><a href="https://spacedesign.art/card/inspiration/8cecda7dc709ac9f"><img src="https://media.spacedesign.art/media/8cecda7dc709ac9f.jpg" alt="Flick-to-Trash Delete" width="720" /></a></p>

**Tags**: `flick gesture` `projectile motion` `spring animation` `drag interaction` `hit detection` `skeuomorphic icon` `grayscale UI` `soft shadow`
**标签**: `滑动投掷` `抛物线运动` `弹簧动画` `拖拽交互` `命中判定` `拟物图标` `灰度界面` `柔和投影`

## Overview / 设计概览

删除确认变成把文件投进垃圾桶的小游戏，轻量又有惊喜

## Prompt for AI Agents (English)

```text
Build a centered delete confirmation modal on a light gray-white background, using a large white rounded card. Place a bold black title “Delete this file?” at the top with gray helper text below. In the center, show a grayscale skeuomorphic trash bin with the opening facing up, and a translucent file icon with its filename below. Let users drag or flick the file upward; on release, it follows a velocity-based parabola toward the bin. If it lands inside, drop it into the bin and complete deletion; if missed, spring it back. Show an instruction at the bottom left and the miss count at the bottom right. Use sans-serif typography, soft shadows, and light spring motion.
```

## Agent 复刻提示词（中文）

```text
制作一个居中的删除确认弹窗，浅灰白背景，白色大圆角卡片。顶部放黑色粗体标题“Delete this file?”，下面是灰色说明文字。中央画一个灰度拟物垃圾桶，桶口朝上；下方放半透明文件图标和文件名。用户可按住文件向上拖拽或快速滑动，松手后文件按速度沿抛物线飞向垃圾桶，命中后落入桶中并完成删除，未命中则弹簧回弹。底部左侧显示操作提示，右侧显示失误次数。整体使用无衬线字体、柔和阴影、轻盈弹簧动效。
```

## Design Highlights / 设计亮点

- **单居中构图**: 白色圆角卡片居中，垃圾桶在上、文件图标在下，全部沿中轴对齐，视线自然集中到投掷路径。
- **克制的灰度层次**: 背景为近白灰色，正文黑色，次要文字和文件用浅灰，靠明度区分信息，画面干净无压迫感。
- **拟物垃圾桶**: 桶身用灰白渐变和柔和投影表现圆角体积，桶口略宽、底部收窄，像真实小纸篓，识别成本低。
- **游戏化删除文案**: 标题说明风险，副文案写“揉皱并丢进垃圾桶”，底部提示上滑或直接投，降低破坏性操作的紧张感。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `flick gesture` | 滑动投掷 | 快速向上甩动元素，系统按甩动速度继续运动 |
| `projectile motion` | 抛物线运动 | 物体同时向前和向下运动形成弧线 |
| `spring animation` | 弹簧动画 | 带惯性和回弹的自然运动效果 |
| `drag interaction` | 拖拽交互 | 按住对象并移动指针来改变位置 |
| `hit detection` | 命中判定 | 判断移动对象是否落到目标区域 |
| `skeuomorphic icon` | 拟物图标 | 模仿真实物体材质和光影的图标 |
| `grayscale UI` | 灰度界面 | 主要依靠黑白灰建立视觉层级 |
| `soft shadow` | 柔和投影 | 模糊范围大、颜色淡的阴影 |

## Techniques / 实现手法

- **指针拖拽手势**: 监听 pointerdown、pointermove、pointerup，把文件图标的水平和垂直位移绑定到指针，松手后进入判定。
- **投掷物理动画**: 根据松手速度给文件一个初速度，配合重力模拟抛物线；可用约 600ms 到 900ms 的 cubic-bezier 近似。
- **弹簧回弹**: 未命中时文件用 spring 回到原位，大致 stiffness 220、damping 18；命中后轻微缩放并落入桶内。
- **柔和阴影与模糊**: 卡片用大偏移、低透明度阴影，垃圾桶投影约 12px 到 20px 模糊半径；文件可在拖动时轻微旋转。

## Best Used For / 适用场景

- 文件或图片删除确认
- 草稿箱内容丢弃
- 回收站轻量互动操作

## Pitfalls to Avoid / 避坑提醒

- 动画过长影响高频删除效率
- 游戏感太强削弱删除严肃性
- 没有提供普通按钮或撤销入口

## Practice Exercise / 动手练习

给现有删除弹窗加一个可拖动文件图标，先只做命中落入和未命中回弹两个状态，控制在 1 秒内。

---

Credits belong to [@nilseller](https://x.com/nilseller/status/2077423947004641474). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
