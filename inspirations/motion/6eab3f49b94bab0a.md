---
id: "6eab3f49b94bab0a"
title: "Letter-Tile Password Gate"
category: "Motion"
category_zh: "动效"
creator: "@hours"
source_url: "https://x.com/hours/status/2079600012934414514"
poster: "https://media.spacedesign.art/media/6eab3f49b94bab0a.jpg"
video: "https://media.spacedesign.art/media/6eab3f49b94bab0a.mp4"
card_url: "https://spacedesign.art/card/inspiration/6eab3f49b94bab0a"
tags: ["letter tile", "password gate", "flip animation", "spring easing", "stagger", "hidden input", "focus state", "error shake"]
tags_zh: ["字母方块", "密码门", "翻牌动效", "弹簧缓动", "交错延迟", "隐藏输入框", "聚焦状态", "错误震动"]
---

# Letter-Tile Password Gate

> **Category**: Motion (动效) · **Creator**: [@hours](https://x.com/hours) · [Original Post](https://x.com/hours/status/2079600012934414514) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/6eab3f49b94bab0a)

<p><a href="https://spacedesign.art/card/inspiration/6eab3f49b94bab0a"><img src="https://media.spacedesign.art/media/6eab3f49b94bab0a.jpg" alt="Letter-Tile Password Gate" width="720" /></a></p>

**Tags**: `letter tile` `password gate` `flip animation` `spring easing` `stagger` `hidden input` `focus state` `error shake`
**标签**: `字母方块` `密码门` `翻牌动效` `弹簧缓动` `交错延迟` `隐藏输入框` `聚焦状态` `错误震动`

## Overview / 设计概览

字母方块密码门，把输密码做成轻弹、翻动的字母拼合仪式。

## Prompt for AI Agents (English)

```text
Create a centered letter-tile password gate with six equal rounded square tiles in a horizontal row, 12px gaps, light background, thin borders, and soft shadows. Use uppercase sans-serif letters. On input, the active tile flips on the X axis with a subtle spring in about 240ms. The focused tile has a darker outline. On error, the whole row shakes gently. Keep the scene minimal, refined, and spacious.
```

## Agent 复刻提示词（中文）

```text
设计一个居中的字母方块密码输入组件，6 个等宽圆角小方块水平排列，间距 12px，白色或浅灰底，细边框和柔和阴影。使用无衬线大写字母，输入时对应方块沿 X 轴翻转并轻微弹起，约 240ms，聚焦格有深色描边，错误时整组轻震。背景留白，风格极简、精致、克制。
```

## Design Highlights / 设计亮点

- **方块化字母**: 密码字符藏在等宽小方砖里，单块尺寸统一、间距规整，形成清晰的输入节奏。
- **翻转反馈**: 输入后字母块做短距离翻转或弹跳，反馈约 200 到 350ms，轻快但不拖沓。
- **极简留白**: 画面以浅色背景和居中组件为主，方块周围保留充足留白，注意力集中在密码动作。
- **状态明确**: 空字符、已输入、聚焦、错误状态用阴影、边框或颜色区分，用户知道当前输入位置。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `letter tile` | 字母方块 | 把单个字符放进独立小卡片里显示。 |
| `password gate` | 密码门 | 进入私密内容前的密码验证界面。 |
| `flip animation` | 翻牌动效 | 元素像卡片一样旋转切换正反两面。 |
| `spring easing` | 弹簧缓动 | 元素到位后带一点回弹的运动曲线。 |
| `stagger` | 交错延迟 | 多个元素按顺序延迟一点播放动画。 |
| `hidden input` | 隐藏输入框 | 真实输入框透明，界面只展示自定义字符格。 |
| `focus state` | 聚焦状态 | 提示用户当前正在操作哪一个格子。 |
| `error shake` | 错误震动 | 验证失败时左右轻晃提示输入有误。 |

## Techniques / 实现手法

- **CSS 3D Transform**: 每个字母 tile 用 perspective 加 rotateX 或 rotateY 翻牌，backface-visibility 隐藏背面。
- **弹簧缓动**: 用 cubic-bezier(.2,.9,.25,1.2) 或 spring，时长约 240ms，产生轻微回弹。
- **隐藏输入框**: 透明 input 覆盖或监听 keydown，视觉上只显示 tile，输入值与格子数组同步。
- **微动效编排**: 按输入位置触发单个 tile，配合 20ms 内 stagger，错误时整组左右震动约 300ms。

## Best Used For / 适用场景

- App 登录或二次验证
- 私密相册和文件入口
- 儿童或游戏化产品的暗号解锁

## Pitfalls to Avoid / 避坑提醒

- 动画过重导致登录等待变长
- 只靠颜色区分状态，边界不清
- 真实密码字符暴露或可被截图读取

## Practice Exercise / 动手练习

给现有验证码输入框做 6 个方格，加入 240ms 翻转、聚焦描边和错误轻震。

---

Credits belong to [@hours](https://x.com/hours/status/2079600012934414514). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
