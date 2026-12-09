#!/usr/bin/env node
// Local search across all 778 inspirations, 50 skills, and 97 tools
// Usage: node scripts/search.mjs "onboarding" [--category motion] [--limit 10]
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
let cat = "";
let limit = 10;
const terms = [];

for (let i = 0; i < args.length; i++) {
  if (args[i] === "--category" && args[i + 1]) { cat = args[++i].toLowerCase(); continue; }
  if (args[i] === "--limit" && args[i + 1]) { limit = Math.max(1, Number(args[++i]) || 10); continue; }
  terms.push(args[i].toLowerCase());
}

const { items } = JSON.parse(fs.readFileSync(path.join(root, "data/index.json"), "utf8"));
const matches = items.filter((it) => {
  if (cat && it.categorySlug !== cat && it.category.toLowerCase() !== cat) return false;
  if (!terms.length) return true;
  const hay = [it.title, it.category, it.categoryZh, it.creator, it.summary, ...it.tags, ...it.tagsZh].join(" ").toLowerCase();
  return terms.every((t) => hay.includes(t));
});

console.log(`Found ${matches.length} matches (showing ${Math.min(limit, matches.length)}):
`);
for (const m of matches.slice(0, limit)) {
  console.log(`- [${m.category}] ${m.title} (${m.creator})`);
  console.log(`  File: ${m.file}`);
  console.log(`  Tags: ${m.tags.slice(0, 6).join(", ")}`);
  console.log(`  Live: ${m.cardUrl}
`);
}
