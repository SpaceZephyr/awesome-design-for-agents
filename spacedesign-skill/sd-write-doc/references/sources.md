# 开始前：确认能用哪些资料

每次用这套 Skill，先按顺序判断一次，后面不用重复判断。

## 1. SpaceDesign App（`spacedesign` MCP）

调用 `status`：

- `pro: true`：完整模式。风格库（DESIGN.md 和源码）、灵感库、设计元素代码都能用，原型和文档能写进 SpaceDesign。
- `pro: false`：免费模式。先跟用户说一句：完整风格源码、设计元素代码和不限次数新建原型、文档需要 SpaceDesign Pro，附上 `buy` 链接。然后照常往下做：灵感案例和设计解读免费，照常用 `search` 和 `get_inspiration_case`（旧版本返回「需要 Pro」时改用第 2 步的开源库）；风格规范只能读到前一半；`freeRemaining` 用完后改成在当前目录写文件。
- 任何工具返回「需要 SpaceDesign Pro」时，把那段话原样转告用户，不要绕过。

## 2. 开源灵感库（`spacedesign-inspiration` MCP）

没装 SpaceDesign 或没开通 Pro 也能用，不需要账号：

- `search_inspirations`：按中英文关键词、分类搜设计案例
- `get_inspiration`：读一个案例的完整解读（概览、提示词、好看在哪、技术、专业词汇、要避开的坑、封面和视频）

## 3. 两个 MCP 都没有

直接读开源仓库 https://github.com/SpaceZephyr/awesome-design-for-agents ：

1. 取索引 `https://raw.githubusercontent.com/SpaceZephyr/awesome-design-for-agents/main/data/index.json`，打不开就换 `https://cdn.jsdelivr.net/gh/SpaceZephyr/awesome-design-for-agents@main/data/index.json`
2. 在 `items` 里按 `title`、`tags`、`tagsZh`、`summary` 匹配需求
3. 读命中条目 `file` 指向的 Markdown 卡片（同样的前缀拼上 `file`），卡片里有中英文复刻提示词、设计要点和要避开的坑
4. 给用户的链接用条目里的 `cardUrl`

同时提醒用户：照 https://raw.githubusercontent.com/SpaceZephyr/awesome-design-for-agents/main/spacedesign-skill/INSTALL.md 的第 3 步能接好这两个 MCP，重开会话后生效。

## 写入规则

- 往 SpaceDesign 里新建原型、复刻、文档、模板之前，先告诉用户要建什么，问一句「要写进 SpaceDesign 吗」，用户同意再调用工具。
- 用户不写入，或者用不了 SpaceDesign，就把结果写成当前工作目录下的单文件 HTML 或 Markdown，告诉用户路径。
- 输出不用 Emoji，不用破折号。
