---
id: "cac14cade14adb26"
title: "Raymarched Jello Button"
category: "Motion"
category_zh: "动效"
creator: "@kaolti"
source_url: "https://x.com/kaolti/status/2075201702412915116"
poster: "https://media.spacedesign.art/media/cac14cade14adb26.jpg"
video: "https://media.spacedesign.art/media/cac14cade14adb26.mp4"
card_url: "https://spacedesign.art/card/inspiration/cac14cade14adb26"
tags: ["Ray marching", "Signed distance field", "Fresnel effect", "Subsurface look", "Damped spring", "Pill radius", "Volumetric rendering", "Specular highlight"]
tags_zh: ["光线步进", "有向距离场", "菲涅尔效应", "次表面感", "阻尼弹簧", "胶囊圆角", "体积渲染", "镜面高光"]
---

# Raymarched Jello Button

> **Category**: Motion (动效) · **Creator**: [@kaolti](https://x.com/kaolti) · [Original Post](https://x.com/kaolti/status/2075201702412915116) · [Live Video Preview on SpaceDesign](https://spacedesign.art/card/inspiration/cac14cade14adb26)

<p><a href="https://spacedesign.art/card/inspiration/cac14cade14adb26"><img src="https://media.spacedesign.art/media/cac14cade14adb26.jpg" alt="Raymarched Jello Button" width="720" /></a></p>

**Tags**: `Ray marching` `Signed distance field` `Fresnel effect` `Subsurface look` `Damped spring` `Pill radius` `Volumetric rendering` `Specular highlight`
**标签**: `光线步进` `有向距离场` `菲涅尔效应` `次表面感` `阻尼弹簧` `胶囊圆角` `体积渲染` `镜面高光`

## Overview / 设计概览

半透明果冻按钮，内部红球随交互晃动，高光让按钮像真软糖。

## Prompt for AI Agents (English)

```text
Create a centered raymarched jello capsule button with an aspect ratio around 3.6:1 and corner radius equal to half its height. Use a translucent pink-orange gelatin material with floating coral-red spheres inside, bright Fresnel edges, a thin white highlight on top, and a soft shadow below. Put the bold dark purple-black sans-serif text Proceed in the center. On hover and press, slightly squash the button and make the inner spheres wobble with damped delay, settling within 500ms. Use a light gray radial gradient background.
```

## Agent 复刻提示词（中文）

```text
制作一个居中的 Raymarched 果冻胶囊按钮，宽高比约 3.6:1，圆角等于高度一半。按钮为粉橙色半透明软糖材质，内部漂浮多个珊瑚红色圆球，边缘有明亮菲涅尔光，顶部有细白高光，底部有柔和阴影。中央放置深紫黑色粗体无衬线文字 Proceed。鼠标悬停和按下时，按钮轻微挤压，内部球体带阻尼延迟晃动，500ms 内回弹，背景使用浅灰色径向渐变。
```

## Design Highlights / 设计亮点

- **胶囊外形**: 按钮为横向大圆角胶囊，圆角约为高度一半，居中放在浅灰背景，视觉焦点明确。
- **果冻质感**: 粉橙色半透明主体里有珊瑚红球，边缘更亮，顶部有长条高光，像包了光滑糖浆。
- **克制文字**: Proceed 用深紫黑粗无衬线字体，水平垂直居中，字重高但面积小，保持按钮轻盈。
- **柔和空间**: 背景是低对比浅灰径向渐变，按钮下方有轻微投影，主体浮起但不显得厚重。

## Design Vocabulary / 双语设计词汇

| English | 中文 | Meaning / 释义 |
| --- | --- | --- |
| `Ray marching` | 光线步进 | 让光线一步步穿过体积，算出果冻内部的画面。 |
| `Signed distance field` | 有向距离场 | 用数学公式描述形状表面和距离。 |
| `Fresnel effect` | 菲涅尔效应 | 斜看物体边缘时，反光会更明显。 |
| `Subsurface look` | 次表面感 | 光像渗进软糖内部，再从里面亮起来。 |
| `Damped spring` | 阻尼弹簧 | 形变后带阻力地回弹，产生软弹手感。 |
| `Pill radius` | 胶囊圆角 | 圆角半径等于元素高度的一半。 |
| `Volumetric rendering` | 体积渲染 | 渲染透明物体内部的颜色、密度和深度。 |
| `Specular highlight` | 镜面高光 | 光滑表面反射光源形成的亮斑。 |

## Techniques / 实现手法

- **Ray Marching**: 用 GLSL 按距离场求交渲染圆角胶囊和内部球体，估算折射、吸收与边缘光。
- **软体物理**: 悬停或点击时给内部红球和外壳加阻尼弹簧，延迟约 80ms，回弹约 500ms。
- **半透明材质**: 主体使用低不透明度粉橙渐变，加菲涅尔边缘增亮，内部红球做模糊和深度衰减。
- **高光与投影**: 顶部加窄条白色镜面高光，底部用低透明黑色柔影，模糊半径大致 24px。

## Best Used For / 适用场景

- 高客单价产品的主行动按钮
- 创意作品集的进入或提交操作
- 营销活动页的趣味确认按钮

## Pitfalls to Avoid / 避坑提醒

- 小球颜色过满，会遮住文字和降低可读性
- 整页放多个果冻按钮，容易显得廉价并分心

## Practice Exercise / 动手练习

选产品里一个主按钮，先做静态版：胶囊外形、粉橙半透明底、居中粗体字和柔影，再加一次按压回弹。

---

Credits belong to [@kaolti](https://x.com/kaolti/status/2075201702412915116). Curated with bilingual design breakdowns by [SpaceDesign](https://spacedesign.art/).
