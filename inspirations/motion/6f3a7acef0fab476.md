---
id: "6f3a7acef0fab476"
title: "Optical Prism Spectrum Lab"
category: "Motion"
category_zh: "动效"
creator: "@ctatedev"
source_url: "https://x.com/ctatedev/status/2124035842704654727"
poster: "https://media.spacedesign.art/media/6f3a7acef0fab476.jpg"
video: "https://media.spacedesign.art/media/6f3a7acef0fab476.mp4"
card_url: "https://spacedesign.art/card/inspiration/6f3a7acef0fab476"
tags: ["Prism refraction", "Spectrum", "Additive blending", "Transmission material", "Bloom post-processing", "Hue", "Angle dial", "Parameter binding"]
tags_zh: ["棱镜折射", "光谱", "加法混合", "透射材质", "辉光后处理", "色相", "角度刻度盘", "参数联动"]
---

# Optical Prism Spectrum Lab

> **Category**: Motion (动效) · **Creator**: [@ctatedev](https://x.com/ctatedev) · [Original Post](https://x.com/ctatedev/status/2124035842704654727) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/6f3a7acef0fab476)

<p><a href="https://spacedesign.art/card/inspiration/6f3a7acef0fab476"><img src="https://media.spacedesign.art/media/6f3a7acef0fab476.jpg" alt="Optical Prism Spectrum Lab" width="720" /></a></p>

**Tags**: `Prism refraction` `Spectrum` `Additive blending` `Transmission material` `Bloom post-processing` `Hue` `Angle dial` `Parameter binding`
**标签**: `棱镜折射` `光谱` `加法混合` `透射材质` `辉光后处理` `色相` `角度刻度盘` `参数联动`

## Overview / 设计概览

黑底棱镜分光实验界面，用真实光路把波长、色相和角度讲清楚。

## Prompt for AI Agents (English)

```text
Create a black-background optical prism lab web page. Place a translucent glass triangular prism and a precise circular angle dial at the center. A white beam enters from the left and refracts into a rainbow spectrum at the bottom right. Add a lower-left panel with a blue color swatch, HEX code, wavelength, hue, and angle, using thin gray dividers and white sans-serif typography. Let users drag a control point to change the incident angle, update all values in real time, and give the light beams a soft glow.
```

## Agent 复刻提示词（中文）

```text
制作黑底光学棱镜实验网页，中心是半透明玻璃三角棱镜和精密圆形角度盘，左侧射入白色光束，右下散成彩虹光谱。左下放置蓝色色块、HEX 色号、波长、色相、角度，细灰分隔线，白色无衬线字体。支持拖拽控制点改变入射角，实时更新数据，光束带柔和辉光。
```

## Design Highlights / 设计亮点

- **强焦点光路**: 横向白光切入透明棱镜，右下角散成连续彩虹，黑底让发光线条成为唯一视觉中心。
- **仪器式构图**: 圆形角度盘居中，刻度按 0、30、60、90 循环，细灰线和小十字准星营造精密仪器感。
- **数据面板克制**: 左下信息区用蓝色色块加十六进制色号，细分隔线和右对齐数值，留白充足，读数清楚。
- **玻璃拟物质感**: 棱镜采用深灰半透明体、边缘高光和内部折射亮线，推测配合微弱反射，显得薄而锐利。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `Prism refraction` | 棱镜折射 | 光穿过透明棱镜后改变方向并分散。 |
| `Spectrum` | 光谱 | 白光拆成红到紫的连续颜色带。 |
| `Additive blending` | 加法混合 | 让光效叠加后更亮的渲染方式。 |
| `Transmission material` | 透射材质 | 模拟光线穿过玻璃的三维材质。 |
| `Bloom post-processing` | 辉光后处理 | 给高亮区域加上柔和光晕。 |
| `Hue` | 色相 | 用角度表示颜色在色环上的位置。 |
| `Angle dial` | 角度刻度盘 | 用圆形刻度显示方向角度的界面。 |
| `Parameter binding` | 参数联动 | 一个输入变化后，多个数据同步更新。 |

## Techniques / 实现手法

- **Three.js 玻璃材质**: 用 MeshPhysicalMaterial 做三角棱镜，roughness 接近 0，transmission 较高，再加环境反射和边缘高光。
- **加法混合光束**: 白光和彩虹光束用 AdditiveBlending，配合径向模糊或 Bloom，颜色从红橙黄绿过渡到蓝紫。
- **SVG 角度刻度**: 圆形表盘用细线绘制刻度，主刻度略长，数字低透明度灰色排列，中心保留十字准星。
- **参数联动交互**: 拖拽蓝色控制点更新角度，同步计算 Hue、Wavelength 和 HEX，动效用约 200ms ease-out 过渡。

## Best Used For / 适用场景

- 颜色工具的取色教学页
- 物理光学互动演示
- 设计系统色值说明
- 创意实验室或作品集封面

## Pitfalls to Avoid / 避坑提醒

- 光束过粗会失去精密实验感
- 玻璃反射过多会盖住折射路径
- 面板字重和颜色太多会显乱

## Practice Exercise / 动手练习

给自己产品的取色器做一版黑底详情卡：选一个主色，展示 HEX、HSL 和用途，配一条同色发光线，10 分钟内完成静态稿。

---

Credits belong to [@ctatedev](https://x.com/ctatedev/status/2124035842704654727). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
