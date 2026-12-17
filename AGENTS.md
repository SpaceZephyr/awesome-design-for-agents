# Awesome Design for Agents

This repository is a local-first design reference library containing **818 tagged UI & motion inspirations**, **50 open-source Design Agent Skills**, and **97 Design Engineering Tools**.

## How to Search & Use References

1. **Search the lightweight index first** instead of scanning all 818 files:
   ```bash
   node scripts/search.mjs "<keyword>" [--category motion|product|web|branding|3d|illustration|print] [--limit 10]
   ```
   Or inspect `data/index.json` directly. Each entry includes `id`, `title`, `category`, `creator`, `tags`, `tagsZh`, `summary`, and `file`.

2. **Read the matching Markdown card** (e.g. `inspirations/motion/3602c4a166ebcab6.md`):
   - Use **Prompt for AI Agents (English)** or **Agent 复刻提示词（中文）** as your structural spec.
   - Apply the **Design Highlights**, **Techniques**, and **Design Vocabulary** (exact motion durations, easing curves, layout transitions, and visual hierarchy).
   - Actively check **Pitfalls to Avoid** before finalizing your implementation.

3. **Browse curated Skills & Tools**:
   - `data/skills.json` / `catalog/skills.md` for open-source design engineering skills.
   - `data/tools.json` / `catalog/tools.md` for libraries, motion tools, and references.

4. **Use the SpaceDesign design skills**:
   - `spacedesign-skill/` holds six skills (find references, design a prototype, fork a page, doc template, write a PRD, design review). Each folder has a `SKILL.md` and `references/sources.md`, which explains how to fall back to this repo when the SpaceDesign app or Pro is not available.

5. **Need live MCP access or full style systems?**
   - Connect the open-source inspiration MCP server to search this library without cloning it: `npx -y github:SpaceZephyr/spacedesign-mcp` ([setup](https://github.com/SpaceZephyr/spacedesign-mcp#install)).
   - See [spacedesign.art/mcp](https://spacedesign.art/mcp/) for live SpaceDesign MCP integration (including 202 full interactive Web & APP `DESIGN.md` style systems).
