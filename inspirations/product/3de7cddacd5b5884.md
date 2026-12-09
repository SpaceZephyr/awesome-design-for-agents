---
id: "3de7cddacd5b5884"
title: "A2UI Generative Interface"
category: "Product"
category_zh: "产品"
creator: "@amos_gyamfi"
source_url: "https://x.com/amos_gyamfi/status/2126507154920047045"
poster: "https://media.spacedesign.art/media/3de7cddacd5b5884.jpg"
video: "https://media.spacedesign.art/media/3de7cddacd5b5884.mp4"
card_url: "https://spacedesign.art/card/inspiration/3de7cddacd5b5884"
tags: ["frosted glass", "voice visualization", "real-time transcription", "card-based layout", "soft gradient", "healthcare color palette", "microinteraction", "bottom action bar"]
tags_zh: ["毛玻璃", "语音可视化", "实时转录", "卡片式布局", "柔和渐变", "医疗健康配色", "微交互", "底部操作栏"]
---

# A2UI Generative Interface

> **Category**: Product (产品) · **Creator**: [@amos_gyamfi](https://x.com/amos_gyamfi) · [Original Post](https://x.com/amos_gyamfi/status/2126507154920047045) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/3de7cddacd5b5884)

<p><a href="https://spacedesign.art/card/inspiration/3de7cddacd5b5884"><img src="https://media.spacedesign.art/media/3de7cddacd5b5884.jpg" alt="A2UI Generative Interface" width="720" /></a></p>

**Tags**: `frosted glass` `voice visualization` `real-time transcription` `card-based layout` `soft gradient` `healthcare color palette` `microinteraction` `bottom action bar`
**标签**: `毛玻璃` `语音可视化` `实时转录` `卡片式布局` `柔和渐变` `医疗健康配色` `微交互` `底部操作栏`

## Overview / 设计概览

医疗语音助手界面，用柔和半透卡片把实时通话和病历信息整合得安心、高级。

## Prompt for AI Agents (English)

```text
Design an iPhone medical voice assistant screen in portrait orientation, with a soft cream to pale green gradient background. Place a light pink nurse callback notification card at the top with 20px radius. In the center, show a glossy translucent voice orb, the word Listening, and a user speech bubble. Below, use frosted glass cards for the call transcript, a muted green Call the nurse line button, and chart confirmation. Add three circular controls at the bottom: microphone, messages, and hang up. Use a clean sans-serif typeface, clear hierarchy, generous spacing, and a calm, trustworthy, premium feel.
```

## Agent 复刻提示词（中文）

```text
设计一个iPhone医疗语音助手界面，竖屏，米白到浅绿的柔和渐变背景。顶部放淡粉色护士回电通知卡，20px圆角；中央是带高光的半透明语音球，显示Listening和用户语音气泡；下方用毛玻璃卡片展示通话记录、绿色Call the nurse line按钮和病历确认。底部放麦克风、信息、挂断三个圆形按钮。字体用无衬线体，文字层级清晰，间距宽松，整体安静、可信、精致。
```

## Design Highlights / 设计亮点

- **柔和医疗配色**: 米白浅绿做底，主按钮用灰绿色，关键提醒用淡粉红，降低警报感，整体干净可信。
- **半透明信息层次**: 大卡片约20px圆角，叠在毛玻璃背景上；通知、摘要、操作按钮按优先级垂直排列。
- **居中语音焦点**: 顶部状态栏下方放置圆形光泽球体，标题Listening和短句气泡居中，视线自然聚焦。
- **克制的通话控件**: 底部三颗圆形操作钮，麦克风和信息钮用浅色，挂断用豆沙红，大小约56px，识别清楚。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `frosted glass` | 毛玻璃 | 背景模糊加半透明颜色的界面材质。 |
| `voice visualization` | 语音可视化 | 用图形反馈正在听或正在说话。 |
| `real-time transcription` | 实时转录 | 语音内容一边说一边转成文字。 |
| `card-based layout` | 卡片式布局 | 把信息分组成带圆角的独立容器。 |
| `soft gradient` | 柔和渐变 | 低对比度、颜色过渡平缓的背景。 |
| `healthcare color palette` | 医疗健康配色 | 用绿、米白、淡红传达安全和提醒。 |
| `microinteraction` | 微交互 | 点击、聆听、出现消息时的小动画。 |
| `bottom action bar` | 底部操作栏 | 把高频操作固定在拇指容易点到的位置。 |

## Techniques / 实现手法

- **毛玻璃材质**: 用backdrop-filter: blur(24px到32px)，叠加rgba(255,255,255,0.18)背景和1px半透明白边。
- **渐变球体动效**: 可用CSS radial-gradient做高光，配合scale 0.96到1.04、2秒ease-in-out循环模拟聆听。
- **圆角卡片布局**: 外层卡片20到24px圆角、12到16px内边距；模块间距约12px，使用弱阴影rgba(0,0,0,0.06)。
- **实时转录动效**: 新消息用translateY(8px)加opacity 0到1，时长240ms，缓动cubic-bezier(.2,.8,.2,1)。

## Best Used For / 适用场景

- 远程医疗语音问诊
- 护士回电与紧急指引
- AI健康助手实时摘要

## Pitfalls to Avoid / 避坑提醒

- 红色面积过大，容易制造恐慌
- 毛玻璃和阴影过强，影响文字可读

## Practice Exercise / 动手练习

选一个客服或问诊流程，做一屏通话界面：放状态球、三张圆角信息卡和三个底部按钮，统一绿白配色。

---

Credits belong to [@amos_gyamfi](https://x.com/amos_gyamfi/status/2126507154920047045). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
