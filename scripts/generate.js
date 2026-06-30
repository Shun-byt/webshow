const fs = require("fs");
const path = require("path");

const PROJECTS_DIR = path.join(__dirname, "..", "projects");
const DIST_DIR = path.join(__dirname, "..", "dist");

function parseFrontmatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return { meta: {}, body: text };
  const meta = {};
  const body = match[2].trim();
  for (const line of match[1].split("\n")) {
    const sep = line.indexOf(":");
    if (sep === -1) continue;
    const key = line.slice(0, sep).trim();
    let val = line.slice(sep + 1).trim();
    if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1);
    if (val === "true") val = true;
    else if (val === "false") val = false;
    else if (!isNaN(val) && val !== "") val = Number(val);
    meta[key] = val;
  }
  return { meta, body };
}

const TECH_KEYWORDS = [
  "技术","数据","AI","产品","分析","方法论","总结",
  "架构","系统","性能","工程","代码","开源","API",
  "tech","data","product","engineering","system",
];

function detectStyle(meta, body) {
  if (meta.style && meta.style !== "auto") return meta.style;
  const haystack = (meta.title + " " + meta.description + " " + body).toLowerCase();
  const techScore = TECH_KEYWORDS.filter(kw => haystack.includes(kw.toLowerCase())).length;
  return techScore >= 2 ? "b" : "a";
}

function detectTheme(style) {
  return style === "b" ? "ikb" : "magazine-01";
}

function buildGenerationPrompt(projectName, meta, body) {
  const style = detectStyle(meta, body);
  const theme = meta.theme && meta.theme !== "auto" ? meta.theme : detectTheme(style);
  const imageCount = meta.image_count || 2;
  return {
    project: projectName,
    style: style === "b" ? "瑞士国际主义 (Style B)" : "电子杂志 x 电子墨水 (Style A)",
    styleKey: style,
    theme: theme,
    slides: meta.slides || 8,
    title: meta.title,
    subtitle: meta.subtitle || "",
    description: meta.description || "",
    project_url: meta.project_url || "",
    imageCount: imageCount,
    contentBody: body,
    outputPath: path.join(DIST_DIR, projectName, "index.html"),
  };
}

function main() {
  const args = process.argv.slice(2);
  const allMode = args.includes("--all");
  if (!fs.existsSync(PROJECTS_DIR)) { console.error("错误：projects/ 目录不存在"); process.exit(1); }
  let projects;
  if (allMode) {
    projects = fs.readdirSync(PROJECTS_DIR, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name);
  } else if (args.length > 0 && !args[0].startsWith("--")) {
    projects = [args[0]];
  } else {
    console.error("用法: node scripts/generate.js <project-name> | --all");
    process.exit(1);
  }
  for (const name of projects) {
    const contentPath = path.join(PROJECTS_DIR, name, "content.md");
    if (!fs.existsSync(contentPath)) { console.warn("跳过 %s: 未找到 content.md", name); continue; }
    const raw = fs.readFileSync(contentPath, "utf-8");
    const { meta, body } = parseFrontmatter(raw);
    const prompt = buildGenerationPrompt(name, meta, body);
    const outDir = path.join(DIST_DIR, name);
    if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
    const manifestPath = path.join(outDir, ".generate.json");
    fs.writeFileSync(manifestPath, JSON.stringify(prompt, null, 2), "utf-8");
    console.log("=== 项目: %s ===", name);
    console.log("风格: %s", prompt.style);
    console.log("主题: %s", prompt.theme);
    console.log("页数: %d | 配图: %d | 标题: %s", prompt.slides, prompt.imageCount, prompt.title);
    console.log("指令保存到: %s\n", manifestPath);
  }
  require(path.join(__dirname, "build-index.js"));
}
main();