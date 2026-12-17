# spacedesign-skill

[中文](#中文) · [English](#english)

## 中文

SpaceDesign 出品的 6 个设计 Skill，给 Claude Code、Codex 等能读取 SKILL.md 的 Agent 用。

| Skill | 做什么 |
|---|---|
| [sd-reference](sd-reference/SKILL.md) | 按需求找参考：风格、灵感案例、动效组件配色，附链接，覆盖网页、APP、小程序和动效 |
| [sd-design](sd-design/SKILL.md) | 选风格画可交互原型，按反馈修改、加页 |
| [sd-fork](sd-fork/SKILL.md) | 把网页链接、截图或 HTML 1:1 复刻成原型 |
| [sd-doc-template](sd-doc-template/SKILL.md) | 把一份需求文档提炼成可复用的模板 |
| [sd-write-doc](sd-write-doc/SKILL.md) | 根据原型和修改点写需求文档 |
| [sd-review](sd-review/SKILL.md) | 对照风格规范和平台规范做设计走查，列清单后一次改掉 |

### 安装

```bash
npx skills add SpaceZephyr/awesome-design-for-agents -g -y
```

再按 [INSTALL.md](INSTALL.md) 接好 MCP。也可以把下面这句复制给 Agent，让它一次装好：

```text
安装 SpaceDesign 设计 Skill，按这份说明一步步做：https://raw.githubusercontent.com/SpaceZephyr/awesome-design-for-agents/main/spacedesign-skill/INSTALL.md
```

也可以自己手动装：

```bash
git clone https://github.com/SpaceZephyr/awesome-design-for-agents.git
cp -r awesome-design-for-agents/spacedesign-skill/sd-* ~/.claude/skills/   # Codex 换成 ~/.codex/skills/
claude mcp add -s user spacedesign-inspiration -- npx -y github:SpaceZephyr/spacedesign-mcp
```

### 需要什么

- 免费：不装 SpaceDesign 也能用，案例来自本仓库的灵感库，原型和文档写在当前目录。
- 完整：本机装好 [SpaceDesign](https://spacedesign.art/zh/) 并开通 [Pro](https://spacedesign.art/zh/pricing/)，能用全部风格（DESIGN.md 和源码）和设计元素代码，原型和文档直接写进 App。

### 怎么用

装好后重开 Agent 会话，直接说需求，Agent 会自己选用合适的 Skill：

- 「找几个深色数据看板的参考」
- 「用暖纸风格画一个会员中心」
- 「把这个网站的首页和价格页复刻出来」
- 「根据订单列表原型写一份 PRD」
- 「走查一下这个页面」

## English

Six design skills by SpaceDesign for Claude Code, Codex and any agent that reads SKILL.md.

| Skill | What it does |
|---|---|
| [sd-reference](sd-reference/SKILL.md) | Finds references across styles, inspiration and UI elements, with links, for web, app, mini program and motion |
| [sd-design](sd-design/SKILL.md) | Draws a clickable prototype in a chosen style, then revises it or adds pages |
| [sd-fork](sd-fork/SKILL.md) | Rebuilds a web page, screenshot or HTML file 1:1 as a prototype |
| [sd-doc-template](sd-doc-template/SKILL.md) | Turns a spec into a reusable doc template |
| [sd-write-doc](sd-write-doc/SKILL.md) | Writes a PRD from a prototype and its changes |
| [sd-review](sd-review/SKILL.md) | Reviews a page against its style and platform rules, then fixes the issues in one pass |

### Install

```bash
npx skills add SpaceZephyr/awesome-design-for-agents -g -y
```

Then connect the MCP servers with [INSTALL.md](INSTALL.md). Or paste this line to your agent and let it do both:

```text
Install the SpaceDesign design skills by following these steps: https://raw.githubusercontent.com/SpaceZephyr/awesome-design-for-agents/main/spacedesign-skill/INSTALL.md
```

Or install by hand:

```bash
git clone https://github.com/SpaceZephyr/awesome-design-for-agents.git
cp -r awesome-design-for-agents/spacedesign-skill/sd-* ~/.claude/skills/   # or ~/.codex/skills/ for Codex
claude mcp add -s user spacedesign-inspiration -- npx -y github:SpaceZephyr/spacedesign-mcp
```

### Requirements

- Free: works without the SpaceDesign app. References come from this repo's inspiration library, and prototypes and docs are written to your working folder.
- Full: with the [SpaceDesign](https://spacedesign.art/) app and [Pro](https://spacedesign.art/pricing/), skills use every style (DESIGN.md and source) and UI element code, and write prototypes and docs into the app.

The skill instructions are written in Chinese; agents follow them in any language.
