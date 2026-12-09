---
id: "fcc6b19ceb1ee03e"
title: "Figure in a Particle Field"
category: "Motion"
category_zh: "动效"
creator: "@ALCrego_"
source_url: "https://x.com/ALCrego_/status/2082487660027736434"
poster: "https://media.spacedesign.art/media/fcc6b19ceb1ee03e.jpg"
video: "https://media.spacedesign.art/media/fcc6b19ceb1ee03e.mp4"
card_url: "https://spacedesign.art/card/inspiration/fcc6b19ceb1ee03e"
tags: ["particle system", "bloom post-processing", "additive blending", "symmetrical composition", "silhouette", "film grain", "vignette", "high contrast"]
tags_zh: ["粒子系统", "辉光后处理", "加法混合", "中心对称构图", "剪影", "胶片颗粒", "暗角", "高反差"]
---

# Figure in a Particle Field

> **Category**: Motion (动效) · **Creator**: [@ALCrego_](https://x.com/ALCrego_) · [Original Post](https://x.com/ALCrego_/status/2082487660027736434) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/fcc6b19ceb1ee03e)

<p><a href="https://spacedesign.art/card/inspiration/fcc6b19ceb1ee03e"><img src="https://media.spacedesign.art/media/fcc6b19ceb1ee03e.jpg" alt="Figure in a Particle Field" width="720" /></a></p>

**Tags**: `particle system` `bloom post-processing` `additive blending` `symmetrical composition` `silhouette` `film grain` `vignette` `high contrast`
**标签**: `粒子系统` `辉光后处理` `加法混合` `中心对称构图` `剪影` `胶片颗粒` `暗角` `高反差`

## Overview / 设计概览

黑白粒子隧道中悬浮的人影，靠三条光束和中心对称构图制造神圣上升感

## Prompt for AI Agents (English)

```text
Create a black-and-white surreal motion visual. Vertical composition: a human silhouette floats on the central axis, with three thin white light beams extending from both hands and feet, and a soft glow above the head. The background is a vertical elliptical particle tunnel made of tens of thousands of tiny bright grains, dense in the center and fading toward the edges. Near-black background, high contrast, film grain, subtle vignette, slow camera dolly-in, particles drifting and shimmering gently, light beams breathing softly. Mysterious, sacred, quiet atmosphere.
```

## Agent 复刻提示词（中文）

```text
生成一张黑白超现实动态视觉：竖版构图，一个人物剪影悬浮在画面中轴，双手和脚下延伸三条细长白色光束，头顶有柔和光晕。背景是由数万微小亮颗粒组成的竖向椭圆粒子隧道，中间密集、四周渐隐。近黑背景，高反差，胶片颗粒，轻微暗角，摄像机缓慢向前推进，粒子轻微漂移闪烁，光束有微弱呼吸亮度，氛围神秘、神圣、安静。
```

## Design Highlights / 设计亮点

- **强中心对称构图**: 人物占画面中轴，三条竖光从上到下贯穿；粒子聚成竖向椭圆隧道，视线被牢牢锁在中心。
- **纯黑白高反差**: 背景近黑，光束接近纯白，人物是深灰剪影；只用明度拉开层次，画面干净且有仪式感。
- **粒子噪点质感**: 全图铺满细小亮颗粒，中间密集、四周稀疏，像雨幕或星尘，给数字画面增加胶片颗粒和空间深度。
- **光束引导情绪**: 头部上方有扩散光晕，双手和脚下延伸出细长亮线；线条把人物托住，形成悬浮、飞升的感觉。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `particle system` | 粒子系统 | 用大量小点模拟雨、星尘或烟雾。 |
| `bloom post-processing` | 辉光后处理 | 让亮部向外扩散，形成发光感。 |
| `additive blending` | 加法混合 | 亮色叠加，越叠越接近白色。 |
| `symmetrical composition` | 中心对称构图 | 主体放在中轴，画面左右保持平衡。 |
| `silhouette` | 剪影 | 只保留人物外轮廓，细节压暗。 |
| `film grain` | 胶片颗粒 | 铺满画面的细小噪点，增加质感。 |
| `vignette` | 暗角 | 画面四周压暗，让视线集中到中间。 |
| `high contrast` | 高反差 | 黑白差距很大，亮暗分界明确。 |

## Techniques / 实现手法

- **Three.js 粒子系统**: 用数万个 Points 分布在椭圆管状空间，大小约 1 到 3px，透明度随深度变化，配合摄像机缓慢推进。
- **人物剪影与发光合成**: 导入去背人物素材，压成深灰近黑；光束用 AdditiveBlending 叠加，制造亮部穿透效果。
- **Bloom 辉光后处理**: 对高亮线条启用 UnrealBloomPass，阈值大致 0.7，强度中等，半径偏大，让光束边缘柔和扩散。
- **胶片颗粒与暗角**: 叠加动态黑白噪点，颗粒透明度约 8% 到 15%；四周加径向暗角，强化中间隧道和视觉焦点。

## Best Used For / 适用场景

- 音乐单曲封面或演出视觉
- 科技品牌发布会开场动画
- 冥想、疗愈类 App 的引导页

## Pitfalls to Avoid / 避坑提醒

- 粒子数量过低，隧道空间会显廉价
- 光束过粗或过量，容易像特效堆砌
- 人物细节太清楚，会削弱剪影的神圣感

## Practice Exercise / 动手练习

给自己产品做一张启动页：用纯黑背景，中央放用户或产品剪影，加一条 1px 竖光，再铺一层低透明噪点。

---

Credits belong to [@ALCrego_](https://x.com/ALCrego_/status/2082487660027736434). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
