---
id: "84cae318db21daac"
title: "Voice Persona Picker"
category: "Motion"
category_zh: "动效"
creator: "@aegeantic"
source_url: "https://x.com/aegeantic/status/2070546610908791272"
poster: "https://media.spacedesign.art/media/84cae318db21daac.jpg"
video: "https://media.spacedesign.art/media/84cae318db21daac.mp4"
card_url: "https://spacedesign.art/card/inspiration/84cae318db21daac"
tags: ["Glassmorphism", "Dark mode", "Pill button", "Horizontal scrolling", "Selected state", "Backdrop blur", "Spring animation", "Slider control", "Visual hierarchy"]
tags_zh: ["玻璃拟态", "暗色模式", "胶囊按钮", "横向滚动", "选中态", "背景模糊", "弹簧动画", "滑块控件", "视觉层级"]
---

# Voice Persona Picker

> **Category**: Motion (动效) · **Creator**: [@aegeantic](https://x.com/aegeantic) · [Original Post](https://x.com/aegeantic/status/2070546610908791272) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/84cae318db21daac)

<p><a href="https://spacedesign.art/card/inspiration/84cae318db21daac"><img src="https://media.spacedesign.art/media/84cae318db21daac.jpg" alt="Voice Persona Picker" width="720" /></a></p>

**Tags**: `Glassmorphism` `Dark mode` `Pill button` `Horizontal scrolling` `Selected state` `Backdrop blur` `Spring animation` `Slider control` `Visual hierarchy`
**标签**: `玻璃拟态` `暗色模式` `胶囊按钮` `横向滚动` `选中态` `背景模糊` `弹簧动画` `滑块控件` `视觉层级`

## Overview / 设计概览

暗调语音人格选择面板，用玻璃拟态和红色焦点突出当前声音。

## Prompt for AI Agents (English)

```text
Design a dark mobile voice settings sheet titled Voice Settings with a close button at the top. Arrange voice cards in a horizontal row; the selected card is a red glass gradient pill with name, description, and a white checkmark, while unselected cards are dark translucent glass pills. Below, place a voice activation dropdown, horizontally scrollable circular persona icons, a capsule speed slider, audio source, microphone, and a voice mode toggle. Use a near-black background, 28px corner radius, 24px background blur, thin white strokes, and white sans-serif typography. Add a 240ms spring scale and subtle horizontal slide on selection.
```

## Agent 复刻提示词（中文）

```text
设计一个移动端深色语音设置弹层，标题 Voice Settings，顶部关闭按钮。声音卡片横向排列，选中项为红色玻璃渐变胶囊，显示名称、描述和白色对勾，未选中为深灰半透明玻璃卡。下方依次放语音激活下拉、人格圆形图标横滑选择、语速胶囊滑杆、音频来源、麦克风和语音模式开关。整体近黑背景，28px 圆角，24px 背景模糊，细白描边，白色无衬线字体，切换时带 240ms 弹性缩放和轻微横向滑动。
```

## Design Highlights / 设计亮点

- **暗色层次**: 近黑背景承托深灰卡片，卡片大致 28px 圆角，边缘有细微高光，层级清楚。
- **红色焦点**: 选中的 Ara 卡片用红色渐变和对勾提示，冷灰界面里焦点明确，识别成本低。
- **人格图标**: 横向圆形头像配线性图标，圆内微渐变，文字居中，适合快速扫选不同角色。
- **统一控件**: 下拉、滑杆、开关和列表项都用胶囊形容器，圆角、高度、留白保持一致。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `Glassmorphism` | 玻璃拟态 | 半透明、模糊、带细边框的卡片效果。 |
| `Dark mode` | 暗色模式 | 以深黑深灰为底色的界面配色方案。 |
| `Pill button` | 胶囊按钮 | 圆角接近高度一半的长圆形按钮。 |
| `Horizontal scrolling` | 横向滚动 | 内容沿左右方向滑动查看。 |
| `Selected state` | 选中态 | 提示当前已选项的视觉样式。 |
| `Backdrop blur` | 背景模糊 | 让控件后方内容变模糊的模糊效果。 |
| `Spring animation` | 弹簧动画 | 带轻微回弹的物理感动画。 |
| `Slider control` | 滑块控件 | 拖动圆点在轨道上调节数值的控件。 |
| `Visual hierarchy` | 视觉层级 | 用颜色大小位置区分信息轻重。 |

## Techniques / 实现手法

- **CSS backdrop-filter**: 深色半透明卡片加 backdrop-filter: blur(24px)，边框用 rgba(255,255,255,.12)。
- **线性渐变卡片**: 选中态可用红色斜向渐变，如 #d75458 到 #8f2e35，叠加柔和内阴影增强玻璃边。
- **弹性位移动效**: 卡片切换时缩放 0.96 到 1，位移用约 240ms spring，阻尼约 22，减少生硬感。
- **自定义滑杆**: 轨道高约 8px，已播放部分白色，未播放部分 20% 透明白；滑块约 52×36px 白色胶囊。

## Best Used For / 适用场景

- AI 助手语音人格选择
- 播客或朗读配音设置
- 儿童陪伴应用角色切换

## Pitfalls to Avoid / 避坑提醒

- 红灰对比过弱导致选中项不清
- 卡片圆角和模糊半径不统一
- 横滑项过多却不显示边缘内容

## Practice Exercise / 动手练习

把自己产品里的单选列表改成三张玻璃卡片，只做选中色、对勾和 240ms 弹性切换。

---

Credits belong to [@aegeantic](https://x.com/aegeantic/status/2070546610908791272). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
