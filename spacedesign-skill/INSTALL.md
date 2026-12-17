# 安装 SpaceDesign 设计 Skill（给 Agent 看的步骤）

用户让你安装 SpaceDesign 设计 Skill 时，照下面的步骤做。每步做完再做下一步，全部做完后按第 4 步向用户汇报。

## 1. 装 6 个 Skill

```bash
npx skills add SpaceZephyr/awesome-design-for-agents -g -y
```

它会找到仓库里 `spacedesign-skill/` 下的 6 个 Skill（`sd-reference`、`sd-design`、`sd-fork`、`sd-doc-template`、`sd-write-doc`、`sd-review`），装进本机各个 Agent 的 Skill 目录。

## 2. 命令用不了时手动装

没有 Node 或上面的命令失败时，下载仓库：

```bash
git clone --depth 1 https://github.com/SpaceZephyr/awesome-design-for-agents.git /tmp/sd-skills
```

没有 git 就下载 `https://codeload.github.com/SpaceZephyr/awesome-design-for-agents/zip/refs/heads/main` 并解压。再把 `spacedesign-skill/` 下的 6 个文件夹完整复制到你的 Skill 目录（包括里面的 `references/sources.md`），目录不存在就先建：

| Agent | Skill 目录 |
|---|---|
| Claude Code | `~/.claude/skills/` |
| Codex | `~/.codex/skills/` |
| 其他读取 SKILL.md 的 Agent | `~/.agents/skills/`，或你自己的 Skill 目录 |

```bash
cp -r /tmp/sd-skills/spacedesign-skill/sd-* ~/.claude/skills/
```

Windows 用 PowerShell：`Copy-Item -Recurse "$env:TEMP\sd-skills\spacedesign-skill\sd-*" "$env:USERPROFILE\.claude\skills\"`。装完删掉临时目录。

## 3. 接上 MCP

**开源灵感库 MCP**（所有人都接，不需要账号）：

```bash
claude mcp add -s user spacedesign-inspiration -- npx -y github:SpaceZephyr/spacedesign-mcp
```

Codex 用 `codex mcp add spacedesign-inspiration -- npx -y github:SpaceZephyr/spacedesign-mcp`。其他 Agent 在自己的 MCP 配置里加一个 stdio 服务，命令 `npx`，参数 `-y github:SpaceZephyr/spacedesign-mcp`。

**SpaceDesign App 的 MCP**（本机装了 SpaceDesign 才接）。先看这些位置有没有 App：

- Mac：`/Applications/SpaceDesign.app/Contents/MacOS/SpaceDesign` 或 `~/Applications/SpaceDesign.app/Contents/MacOS/SpaceDesign`
- Windows：`%LOCALAPPDATA%\Programs\SpaceDesign\SpaceDesign.exe` 或 `%ProgramFiles%\SpaceDesign\SpaceDesign.exe`

找到了就用找到的路径注册，参数是 `--mcp`：

```bash
claude mcp add -s user spacedesign -- /Applications/SpaceDesign.app/Contents/MacOS/SpaceDesign --mcp
```

已经有同名 MCP 就跳过，不要重复添加。没找到 App 就跳过这一项，Skill 会自动改用开源灵感库。

## 4. 告诉用户

用一两句话说明：

- 装好了哪 6 个 Skill、装在哪个目录
- 接上了哪些 MCP；没装 SpaceDesign 时说明免费也能用，案例来自开源灵感库，装好 SpaceDesign 并开通 Pro 可用全部风格源码和设计元素代码（https://spacedesign.art/zh/pricing/）
- 需要重开一次会话，新 Skill 和 MCP 才会生效
- 重开后可以直接说「找几个深色数据看板的参考」「用暖纸风格画一个会员中心」「走查一下这个页面」

