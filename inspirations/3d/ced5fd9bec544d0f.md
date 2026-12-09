---
id: "ced5fd9bec544d0f"
title: "Graindrops Shader"
category: "3D"
category_zh: "3D"
creator: "@davidhaz"
source_url: "https://x.com/davidhaz/status/2129166665300811798"
poster: "https://media.spacedesign.art/media/ced5fd9bec544d0f.jpg"
video: "https://media.spacedesign.art/media/ced5fd9bec544d0f.mp4"
card_url: "https://spacedesign.art/card/inspiration/ced5fd9bec544d0f"
tags: ["fragment shader", "distance field", "concentric ripples", "normal perturbation", "Fresnel reflection", "procedural noise", "glow falloff", "post-processing"]
tags_zh: ["片元着色器", "距离场", "同心涟漪", "法线扰动", "菲涅尔反射", "程序式噪点", "光晕衰减", "后处理"]
---

# Graindrops Shader

> **Category**: 3D (3D) · **Creator**: [@davidhaz](https://x.com/davidhaz) · [Original Post](https://x.com/davidhaz/status/2129166665300811798) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/ced5fd9bec544d0f)

<p><a href="https://spacedesign.art/card/inspiration/ced5fd9bec544d0f"><img src="https://media.spacedesign.art/media/ced5fd9bec544d0f.jpg" alt="Graindrops Shader" width="720" /></a></p>

**Tags**: `fragment shader` `distance field` `concentric ripples` `normal perturbation` `Fresnel reflection` `procedural noise` `glow falloff` `post-processing`
**标签**: `片元着色器` `距离场` `同心涟漪` `法线扰动` `菲涅尔反射` `程序式噪点` `光晕衰减` `后处理`

## Overview / 设计概览

深色水滴着色器，蓝紫光束扫过表面，涟漪扩散，科技感很强

## Prompt for AI Agents (English)

```text
Create a dark 3D liquid surface shader with a wide horizontal blue-to-violet light band sweeping from left to right over a near-black navy background. Random raindrop impacts create multiple concentric rings with thin bright edges and soft shadows, slowly expanding outward. Add subtle grain, soft reflections, and depth of field for a calm, restrained, futuristic mood. Mouse clicks can spawn new ripples.
```

## Agent 复刻提示词（中文）

```text
制作深色 3D 液体表面着色器，横向宽幅蓝紫光带从左侧扫到右侧，背景接近黑蓝。表面随机出现水滴冲击点，生成多层同心圆环，圆环带细亮边和微弱阴影，缓慢向外扩散。加入轻微颗粒、柔和反射和景深，整体安静、克制、未来感，可跟随鼠标点击产生新涟漪。
```

## Design Highlights / 设计亮点

- **横向光束构图**: 画面中部一条宽幅柔光从左到右铺开，左侧偏蓝，右侧偏紫，底部压暗，形成明显纵深。
- **水滴涟漪层次**: 圆环大小不一，分布在上方和右侧；边缘有细亮线和暗影，像水面受冲击后的同心波纹。
- **蓝紫冷色渐变**: 主色大致从深黑蓝到 #4f7dff，再过渡到 #7254ff；高饱和光只集中在窄区域，其余保持暗色。
- **细腻表面质感**: 背景不是纯平黑，带有轻微颗粒和柔和反射，像抛光液体或暗色薄膜，画面更耐看。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `fragment shader` | 片元着色器 | 逐像素计算颜色和光效的程序。 |
| `distance field` | 距离场 | 用每个点到中心的距离生成图形。 |
| `concentric ripples` | 同心涟漪 | 从一个点向外扩散的多层圆环。 |
| `normal perturbation` | 法线扰动 | 改变表面朝向，让光线产生凹凸感。 |
| `Fresnel reflection` | 菲涅尔反射 | 斜看表面时反射更明显的效果。 |
| `procedural noise` | 程序式噪点 | 用算法生成不规则细微纹理。 |
| `glow falloff` | 光晕衰减 | 光线从亮中心向边缘慢慢变暗。 |
| `post-processing` | 后处理 | 画面生成后再统一加模糊、颗粒等效果。 |

## Techniques / 实现手法

- **GLSL 片元着色器**: 在 fragment shader 里用正弦波和距离场生成圆环，按时间累加相位，模拟水滴接触后的扩散。
- **程序化距离场**: 对每个水滴中心计算 length(uv-center)，再用 sin(distance*频率-time*速度) 控制环纹数量和运动速度。
- **高斯式横向光晕**: 用一条沿 X 轴延伸、Y 轴快速衰减的渐变色带，叠加蓝到紫的混合，模糊半径大致为画面高度的三分之一。
- **噪点颗粒后处理**: 最后叠加低透明度 fract noise，强度建议 2% 到 5%，减少数字感，让暗部更像真实材质。

## Best Used For / 适用场景

- 科技产品首屏动态背景
- 音乐播放器可视化背景
- AI 产品加载等待界面

## Pitfalls to Avoid / 避坑提醒

- 亮部面积过大，容易失去高级深色感
- 涟漪数量太多，会让画面显得杂乱

## Practice Exercise / 动手练习

把网页首屏 Hero 背景改成深蓝渐变，加一条横向柔光，再用 Canvas 实现点击后三层圆环扩散，控制在 8 秒内循环。

---

Credits belong to [@davidhaz](https://x.com/davidhaz/status/2129166665300811798). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
