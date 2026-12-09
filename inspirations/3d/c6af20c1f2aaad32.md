---
id: "c6af20c1f2aaad32"
title: "Procedural Rimlight Shader"
category: "3D"
category_zh: "3D"
creator: "@Thejudsub"
source_url: "https://x.com/Thejudsub/status/2126710709685817441"
poster: "https://media.spacedesign.art/media/c6af20c1f2aaad32.jpg"
video: "https://media.spacedesign.art/media/c6af20c1f2aaad32.mp4"
card_url: "https://spacedesign.art/card/inspiration/c6af20c1f2aaad32"
tags: ["rim light", "Fresnel effect", "NPR", "toon shading", "bloom", "normal vector", "view vector", "depth of field"]
tags_zh: ["边缘光", "菲涅尔效果", "非真实感绘制", "卡通着色", "泛光", "法线", "视线向量", "景深"]
---

# Procedural Rimlight Shader

> **Category**: 3D (3D) · **Creator**: [@Thejudsub](https://x.com/Thejudsub) · [Original Post](https://x.com/Thejudsub/status/2126710709685817441) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/c6af20c1f2aaad32)

<p><a href="https://spacedesign.art/card/inspiration/c6af20c1f2aaad32"><img src="https://media.spacedesign.art/media/c6af20c1f2aaad32.jpg" alt="Procedural Rimlight Shader" width="720" /></a></p>

**Tags**: `rim light` `Fresnel effect` `NPR` `toon shading` `bloom` `normal vector` `view vector` `depth of field`
**标签**: `边缘光` `菲涅尔效果` `非真实感绘制` `卡通着色` `泛光` `法线` `视线向量` `景深`

## Overview / 设计概览

程序化边缘光 Shader 封面，角色被柔和金边勾出轮廓，二次元体积感强

## Prompt for AI Agents (English)

```text
Create a 3D anime shader showcase cover: on the right, a bust anime character wearing a black bucket hat, white antlers, gray-white hair, and a white-and-cyan jacket. Add procedural warm-white rim lights around the silhouette, shifting to pale cyan on the shoulders, with subtle bloom. Use geometric black, gray, and military-green background panels with blurred red and gold crosses. Place the bold extruded sans-serif title NPR Rimlights on the left, champagne gold with dark depth and soft glow. Cinematic backlight, clean toon shading, tiny floating dust.
```

## Agent 复刻提示词（中文）

```text
制作一张 3D 二次元 Shader 展示封面：右侧为半身动漫角色，戴黑色渔夫帽、白色鹿角和灰白发，穿白青色外套；角色轮廓使用程序化暖白边缘光，肩部转浅青，配轻微 Bloom。背景为黑色、灰色、军绿几何块，散布模糊的红色与金色十字。左侧放粗厚无衬线立体标题 NPR Rimlights，米金色，带深色厚度和柔和外发光。整体电影逆光、干净卡通明暗、轻微漂浮尘埃。
```

## Design Highlights / 设计亮点

- **分层轮廓光**: 帽檐、发丝、鹿角和外套边缘都有暖白到浅青的细亮边，角色从深背景中跳出来。
- **低调背景衬托**: 背景用黑、灰、军绿大色块，配模糊十字符号，前亮后暗，视觉焦点集中在角色。
- **金色立体标题**: NPR Rimlights 用粗厚无衬线大字，米金填充、深色侧面和轻微外发光，压在画面左中部。
- **二次元材质统一**: 皮肤明暗块干净，衣服保留柔和受光，边缘光不过曝，兼顾手绘感和 3D 体积。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `rim light` | 边缘光 | 从后侧照亮物体边缘的亮光。 |
| `Fresnel effect` | 菲涅尔效果 | 越斜着看表面，反光越明显。 |
| `NPR` | 非真实感绘制 | 用程序模拟手绘或卡通风格。 |
| `toon shading` | 卡通着色 | 把光影分成少数几块颜色。 |
| `bloom` | 泛光 | 让亮部向外扩散发光。 |
| `normal vector` | 法线 | 描述模型表面朝向的方向。 |
| `view vector` | 视线向量 | 从物体表面指向相机的方向。 |
| `depth of field` | 景深 | 主体清晰，远处或近处模糊。 |

## Techniques / 实现手法

- **Fresnel 边缘光**: 在 Shader 中用视线与法线夹角计算边缘，视角越掠射亮度越高，再乘光向和自定义颜色。
- **后处理 Bloom**: 对高亮边缘和标题做轻微泛光，推测阈值约 0.8，半径偏小，形成柔边但保留轮廓。
- **NPR Toon Shading**: 漫反射按阶梯分成两到三个色阶，阴影边界做轻微平滑，避免真实摄影的复杂灰阶。
- **景深与散景背景**: 背景十字和色块降低清晰度，角色保持锐利；可用相机景深或模糊贴图拉开前后层级。

## Best Used For / 适用场景

- 游戏角色登场和换装界面
- 3D 材质 Shader 作品封面
- 虚拟主播直播视觉包装

## Pitfalls to Avoid / 避坑提醒

- 边缘光过粗会像描边贴纸
- Bloom 过强会丢失衣物细节
- 所有模型同色描边会缺少层次

## Practice Exercise / 动手练习

给一个 3D 角色卡片加 Fresnel 边缘光，先用暖白色、宽度 0.03，再用 Bloom 强度 0.3 测试。

---

Credits belong to [@Thejudsub](https://x.com/Thejudsub/status/2126710709685817441). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
