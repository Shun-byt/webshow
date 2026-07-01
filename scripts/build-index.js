const fs = require("fs");
const path = require("path");

const PROJECTS_DIR = path.join(__dirname, "..", "projects");
const DIST_DIR = path.join(__dirname, "..", "dist");

function parseFrontmatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return {};
  const meta = {};
  for (const line of match[1].split("\n")) {
    const sep = line.indexOf(":");
    if (sep === -1) continue;
    const key = line.slice(0, sep).trim();
    let val = line.slice(sep + 1).trim();
    if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1);
    if (val === "true") val = true;
    else if (val === "false") val = false;
    meta[key] = val;
  }
  return meta;
}

const projects = [];
const dirs = fs.readdirSync(PROJECTS_DIR, { withFileTypes: true });
for (const d of dirs) {
  if (!d.isDirectory()) continue;
  const contentPath = path.join(PROJECTS_DIR, d.name, "content.md");
  if (!fs.existsSync(contentPath)) continue;
  const raw = fs.readFileSync(contentPath, "utf-8");
  const meta = parseFrontmatter(raw);
  const distHtml = path.join(DIST_DIR, d.name, "index.html");
  const hasDeck = fs.existsSync(distHtml);
  projects.push({
    name: d.name,
    title: meta.title || d.name,
    description: meta.description || "",
    style: meta.style || "auto",
    date: meta.date || "",
    project_url: meta.project_url || "",
    path: "/" + d.name + "/",
    hasDeck: hasDeck,
  });
}

const outDir = path.join(DIST_DIR, "api");
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "projects.json"), JSON.stringify(projects, null, 2), "utf-8");
console.log("已生成 %d 个项目数据（%d 个有 deck）", projects.length, projects.filter(p => p.hasDeck).length);