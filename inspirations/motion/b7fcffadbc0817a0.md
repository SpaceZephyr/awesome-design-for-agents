---
id: "b7fcffadbc0817a0"
title: "Pinch-and-Crumple Cloth"
category: "Motion"
category_zh: "动效"
creator: "@FerminFerb"
source_url: "https://x.com/FerminFerb/status/2080682878958965121"
poster: "https://media.spacedesign.art/media/b7fcffadbc0817a0.jpg"
video: "https://media.spacedesign.art/media/b7fcffadbc0817a0.mp4"
card_url: "https://spacedesign.art/card/inspiration/b7fcffadbc0817a0"
tags: ["cloth simulation", "mass-spring system", "pinch interaction", "raycasting", "fragment shader", "normal-based shading", "damped spring-back", "silver gelatin texture"]
tags_zh: ["布料模拟", "弹簧质点", "捏合交互", "射线检测", "片元着色器", "法线明暗", "阻尼回弹", "银盐质感"]
---

# Pinch-and-Crumple Cloth

> **Category**: Motion (动效) · **Creator**: [@FerminFerb](https://x.com/FerminFerb) · [Original Post](https://x.com/FerminFerb/status/2080682878958965121) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/b7fcffadbc0817a0)

<p><a href="https://spacedesign.art/card/inspiration/b7fcffadbc0817a0"><img src="https://media.spacedesign.art/media/b7fcffadbc0817a0.jpg" alt="Pinch-and-Crumple Cloth" width="720" /></a></p>

**Tags**: `cloth simulation` `mass-spring system` `pinch interaction` `raycasting` `fragment shader` `normal-based shading` `damped spring-back` `silver gelatin texture`
**标签**: `布料模拟` `弹簧质点` `捏合交互` `射线检测` `片元着色器` `法线明暗` `阻尼回弹` `银盐质感`

## Overview / 设计概览

黑布被手指捏起皱缩，实时布料物理与银盐质感很惊艳

## Prompt for AI Agents (English)

```text
Create a centered web demo: a vertical black soft cloth inside a white window, with mottled grayscale silver-gelatin texture and irregular edges. Place two compact lines of bright red bold condensed sans-serif capitals at the center: DARKROOM / ENGINEERING. When the user pinches or drags the cloth, real-time wrinkles, bumps, and shadows form around the contact point, then it slowly springs back with damping. Keep the composition minimal, high-contrast black and white, using red only for the text.
```

## Agent 复刻提示词（中文）

```text
制作一个居中网页演示：白色窗口内放一块竖向黑色软布，布面有银盐照片般灰白斑驳纹理和不规则边缘。中央放两行紧凑的正红色大写粗窄无衬线字 DARKROOM / ENGINEERING。用户用鼠标拖捏布面时，触点周围实时起皱、隆起、投影变化，松开后带阻尼缓慢回弹。整体极简，黑白对比强，红色只用于文字。
```

## Design Highlights / 设计亮点

- **强聚焦构图**: 白色大窗口留足负空间，黑色布块居中偏小，红色两行字位于布料视觉中心。
- **黑白银盐质感**: 黑底上叠加灰白斑驳光影，边缘不规则，像揉皱的相纸或湿软布料。
- **红色品牌字**: DARKROOM ENGINEERING 为高饱和正红，粗窄无衬线大写，两行紧凑居中。
- **拟真交互**: 推测指针可拖拽布面，捏合处产生密集褶皱，周围有迟滞回弹和阴影变化。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `cloth simulation` | 布料模拟 | 让平面网格像布一样受力弯曲和回弹 |
| `mass-spring system` | 弹簧质点 | 用点和弹力线模拟柔软物体 |
| `pinch interaction` | 捏合交互 | 两个触点靠近时抓起或挤压物体 |
| `raycasting` | 射线检测 | 判断鼠标在三维物体上的具体位置 |
| `fragment shader` | 片元着色器 | 逐像素控制颜色、光影和纹理 |
| `normal-based shading` | 法线明暗 | 根据表面朝向计算哪里亮哪里暗 |
| `damped spring-back` | 阻尼回弹 | 物体恢复形状时逐渐减慢，减少弹跳 |
| `silver gelatin texture` | 银盐质感 | 传统黑白照片的颗粒和灰阶质感 |

## Techniques / 实现手法

- **Three.js 布料模拟**: 用细分网格加弹簧质点或 Verlet 约束，拖拽点施力，网格随约束产生褶皱。
- **GLSL 褶皱明暗**: 片元着色器根据法线变化计算高光和暗部，叠加噪声贴图模拟银盐颗粒。
- **指针射线交互**: Raycaster 命中布面网格，把指针坐标转成局部受力点，限制拖拽半径。
- **弹簧回弹**: 松开后用阻尼弹簧恢复，大致 stiffness 60、damping 8，保留少量折痕。

## Best Used For / 适用场景

- 品牌官网首屏互动
- 材料或服装产品展示
- 创意作品集开场动画

## Pitfalls to Avoid / 避坑提醒

- 褶皱过多会盖住中心文字
- 物理参数太硬会像铁片不像布

## Practice Exercise / 动手练习

把产品首屏主视觉做成一块可拖拽平面，只在触点半径内加扭曲和阴影，10 分钟内测试三档回弹速度。

---

Credits belong to [@FerminFerb](https://x.com/FerminFerb/status/2080682878958965121). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
