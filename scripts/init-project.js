const fs = require("fs");
const path = require("path");

const PROJECTS_DIR = path.join(__dirname, "..", "projects");

function main() {
  const args = process.argv.slice(2);
  const name = args[0];
  if (!name) {
    console.error("用法: node scripts/init-project.js <project-name> [style] [theme]");
    process.exit(1);
  }

  const dir = path.join(PROJECTS_DIR, name);
  if (fs.existsSync(dir)) {
    console.error("项目 '%s' 已存在: %s", name, dir);
    process.exit(1);
  }

  fs.mkdirSync(path.join(dir, "images"), { recursive: true });

  const template = "---\n" +
    	itle: \n +
    'subtitle: ""\n' +
    "style: auto\n" +
    "theme: auto\n" +
    "slides: 8\n" +
    "image_count: 2\n" +
    'description: ""\n' +
    'project_url: ""\n' +
    date: \n +
    "---\n" +
    "\n" +
    # \n +
    "\n在这里撰写项目介绍...\n" +
    "\n## 背景\n" +
    "\n## 核心亮点\n" +
    "\n## 成果\n" +
    "\n## 总结与展望\n";

  fs.writeFileSync(path.join(dir, "content.md"), template, "utf-8");
  console.log("✓ 项目 '%s' 已创建: %s", name, dir);
  console.log("  编辑 content.md 填写内容，然后运行:");
  console.log("  node scripts/generate.js %s", name);
}
main();