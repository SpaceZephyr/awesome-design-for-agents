---
id: "22d4c7ce8ef6ded6"
title: "Dithered Glass Effect"
category: "Motion"
category_zh: "动效"
creator: "@davidhaz"
source_url: "https://x.com/davidhaz/status/2129860198789714119"
poster: "https://media.spacedesign.art/media/22d4c7ce8ef6ded6.jpg"
video: "https://media.spacedesign.art/media/22d4c7ce8ef6ded6.mp4"
card_url: "https://spacedesign.art/card/inspiration/22d4c7ce8ef6ded6"
tags: ["dithering", "glass material", "refraction", "Fresnel effect", "shader", "rim light", "low poly"]
tags_zh: ["抖动", "玻璃材质", "折射", "菲涅尔效果", "着色器", "边缘高光", "低多边形"]
---

# Dithered Glass Effect

> **Category**: Motion (动效) · **Creator**: [@davidhaz](https://x.com/davidhaz) · [Original Post](https://x.com/davidhaz/status/2129860198789714119) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/22d4c7ce8ef6ded6)

<p><a href="https://spacedesign.art/card/inspiration/22d4c7ce8ef6ded6"><img src="https://media.spacedesign.art/media/22d4c7ce8ef6ded6.jpg" alt="Dithered Glass Effect" width="720" /></a></p>

**Tags**: `dithering` `glass material` `refraction` `Fresnel effect` `shader` `rim light` `low poly`
**标签**: `抖动` `玻璃材质` `折射` `菲涅尔效果` `着色器` `边缘高光` `低多边形`

## Overview / 设计概览

黑色背景里的深蓝色玻璃三角体，表面布满抖动网点，边缘泛着蓝紫高光。

## Prompt for AI Agents (English)

```text
Create a 3D glass triangular pyramid animation on a black background. Use a deep blue translucent glass material with refraction and internal reflections. Overlay a blue purple dithered dot texture on the surface like printed halftone. Give the edges bright blue highlights and let the dark areas blend into the black background. Rotate the object slowly, using deep blue and indigo tones with small purple and cyan accents, for a calm, mysterious and premium look.
```

## Agent 复刻提示词（中文）

```text
制作一个黑色背景中的 3D 玻璃三角锥动画，材质为深蓝色半透明玻璃，有折射和内部反射。表面叠加蓝紫色抖动网点纹理，像印刷网点。棱边带亮蓝色高光，暗部融入黑色背景。物体缓慢旋转，色调为深蓝、靛蓝，少量紫色和青色点缀，风格冷静、神秘、高级。
```

## Design Highlights / 设计亮点

- **深色玻璃体积**: 三角锥形的透明体在纯黑背景中旋转，内部能看到折射出的线条和层次。
- **抖动网点纹理**: 表面覆盖细密的蓝紫色点阵，像老式印刷的抖动效果，给光滑玻璃增加颗粒感。
- **边缘高光**: 棱边有亮蓝色描边和高光，勾出立体轮廓，暗部几乎融入背景。
- **低饱和冷色调**: 整体以深蓝、靛蓝为主，少量紫和青色点缀，冷静又神秘。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `dithering` | 抖动 | 用不同密度的点模拟明暗过渡的技术。 |
| `glass material` | 玻璃材质 | 透明并能折射光线的 3D 材质。 |
| `refraction` | 折射 | 光线穿过透明物体时发生弯折。 |
| `Fresnel effect` | 菲涅尔效果 | 物体边缘在掠射角下更亮的现象。 |
| `shader` | 着色器 | 在显卡上运行、控制像素颜色的程序。 |
| `rim light` | 边缘高光 | 沿物体轮廓出现的一圈亮光。 |
| `low poly` | 低多边形 | 由少量平面组成的简洁立体造型。 |

## Techniques / 实现手法

- **Three.js 玻璃材质**: 推测用 MeshPhysicalMaterial，transmission 接近 1，roughness 较低，加 thickness 和 ior 做折射。
- **抖动着色器**: 在片元着色器里用 Bayer 矩阵或噪声对亮度做阈值处理，生成有序的点阵颗粒。
- **边缘光**: 用菲涅尔效果让掠射角的边缘更亮，颜色偏蓝紫，增强玻璃轮廓。
- **缓慢旋转**: 物体绕竖直轴缓慢旋转，推测周期几秒，配合暗色环境光。

## Best Used For / 适用场景

- 科技品牌官网首屏
- 音乐或艺术项目视觉
- 产品发布动态海报

## Pitfalls to Avoid / 避坑提醒

- 网点过密会让画面发灰
- 背景不够黑会削弱玻璃的通透感

## Practice Exercise / 动手练习

在 Three.js 里放一个透明三角锥，加蓝色边缘光，再写一个简单的点阵抖动后处理。

---

Credits belong to [@davidhaz](https://x.com/davidhaz/status/2129860198789714119). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
