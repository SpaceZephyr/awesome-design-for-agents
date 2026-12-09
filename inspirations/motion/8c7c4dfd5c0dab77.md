---
id: "8c7c4dfd5c0dab77"
title: "Preset Date Range Slider"
category: "Motion"
category_zh: "动效"
creator: "@kvnkld"
source_url: "https://x.com/kvnkld/status/2033556527571705911"
poster: "https://media.spacedesign.art/media/8c7c4dfd5c0dab77.jpg"
video: "https://media.spacedesign.art/media/8c7c4dfd5c0dab77.mp4"
card_url: "https://spacedesign.art/card/inspiration/8c7c4dfd5c0dab77"
tags: ["date range slider", "segmented control", "frosted glass", "floating label", "timeline tick marks", "soft shadow", "spring easing", "selected state"]
tags_zh: ["日期范围滑块", "分段控制器", "毛玻璃", "浮动标签", "时间刻度", "柔和阴影", "弹性缓动", "选中态"]
---

# Preset Date Range Slider

> **Category**: Motion (动效) · **Creator**: [@kvnkld](https://x.com/kvnkld) · [Original Post](https://x.com/kvnkld/status/2033556527571705911) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/8c7c4dfd5c0dab77)

<p><a href="https://spacedesign.art/card/inspiration/8c7c4dfd5c0dab77"><img src="https://media.spacedesign.art/media/8c7c4dfd5c0dab77.jpg" alt="Preset Date Range Slider" width="720" /></a></p>

**Tags**: `date range slider` `segmented control` `frosted glass` `floating label` `timeline tick marks` `soft shadow` `spring easing` `selected state`
**标签**: `日期范围滑块` `分段控制器` `毛玻璃` `浮动标签` `时间刻度` `柔和阴影` `弹性缓动` `选中态`

## Overview / 设计概览

轻拟物日期范围滑块，用细腻刻度、毛玻璃与弹性浮层呈现时间选择。

## Prompt for AI Agents (English)

```text
Design a light preset date range slider. Center a white rounded card with about 24px corner radius, a thin border, soft shadow, and subtle frosted glass effect. On the top left show March 1 – Today, and on the right place a light gray segmented pill control with This month, Last 7D, 30D, and 90D. The selected option has a white floating background. Below is a horizontal timeline with a back chevron on the left, fine gray tick marks, and evenly spaced month labels December, January, February, and March. The current month is bold and black. At the ending handle, show a floating white 15 Days label with a thin border and soft shadow. While dragging, the label follows the handle using a 300ms spring easing.
```

## Agent 复刻提示词（中文）

```text
设计一个浅色预设日期范围滑块。画面居中放置白色圆角卡片，约 24px 圆角、细边框、柔和投影和轻微毛玻璃。顶部左侧显示 March 1 – Today，右侧是浅灰胶囊分段控件，选项 This month、Last 7D、30D、90D，选中项白底浮起。下方是横向时间轴，左侧返回箭头，细密灰色刻度线，月份 December、January、February、March 等距排布，当前月份黑色加粗。末端有 15 Days 白色浮动标签，带细边框和柔阴影。拖动滑块时标签跟随，使用 300ms 弹性缓动。
```

## Design Highlights / 设计亮点

- **浅色层次**: 近白背景配白色卡片，靠细边、阴影和轻微内发光分层，整体干净柔和。
- **时间刻度**: 细密竖线模拟标尺，月份等距排布；当前 March 加粗，过去月份降低对比。
- **分段预设**: 右侧胶囊切换组包含 This month、Last 7D、30D、90D，选中项白底浮起。
- **浮动标签**: 15 Days 标签压在时间轴末端，白色圆角、细边框和柔阴影强化可拖拽感。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `date range slider` | 日期范围滑块 | 通过拖拽选择开始和结束日期的控件 |
| `segmented control` | 分段控制器 | 一组互斥选项，点选后只保留一个选中态 |
| `frosted glass` | 毛玻璃 | 半透明背景加模糊，让底层内容柔化 |
| `floating label` | 浮动标签 | 跟随操作点悬浮显示数值或状态的标签 |
| `timeline tick marks` | 时间刻度 | 时间轴上表示等距时间单位的短线 |
| `soft shadow` | 柔和阴影 | 模糊半径较大、颜色很淡的投影 |
| `spring easing` | 弹性缓动 | 元素到位前带轻微回弹的动画节奏 |
| `selected state` | 选中态 | 告诉用户当前哪一个选项处于启用状态 |

## Techniques / 实现手法

- **CSS 毛玻璃与投影**: 卡片可用纯白或 80% 透明白，配合 backdrop-filter: blur(20px 到 30px)，外阴影柔且扩散。
- **SVG 时间刻度**: 用 SVG 或循环 div 绘制约 90 根竖线，线宽 1px，透明度按日期位置递减。
- **弹性位移动画**: 滑块拖动建议 250ms 到 400ms，cubic-bezier(.2,.8,.2,1)，标签轻微回弹。
- **分段控制器**: 预设按钮容器浅灰圆角，选中态白色背景加柔和阴影，通过 transform 滑动切换。

## Best Used For / 适用场景

- 数据看板切换统计周期
- 订单和账单按时间筛选
- 广告投放查看历史表现

## Pitfalls to Avoid / 避坑提醒

- 刻度过密或对比太强，显得杂乱
- 滑块边缘缺少反馈，用户不敢拖动
- 选中态只靠颜色区分，层次不够清楚

## Practice Exercise / 动手练习

挑一个现有数据筛选器，画出 7、30、90 天预设切换，并用细线做时间刻度；再给当前选择加一个跟随标签。

---

Credits belong to [@kvnkld](https://x.com/kvnkld/status/2033556527571705911). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
