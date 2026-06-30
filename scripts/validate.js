#!/usr/bin/env node
/**
 * 质量校验脚本
 * 集成 guizang-ppt-skill 的 validate-swiss-deck.mjs
 */

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const DIST_DIR = path.join(__dirname, "..", "dist");
const VALIDATOR = path.join(
  process.env["USERPROFILE"],
  ".codex",
  "skills",
  "guizang-ppt-skill",
  "scripts",
  "validate-swiss-deck.mjs"
);

function main() {
  const args = process.argv.slice(2);
  const target = args[0];

  let files;
  if (target) {
    const htmlPath = path.join(DIST_DIR, target, "index.html");
    if (!fs.existsSync(htmlPath)) {
      console.error("未找到: %s", htmlPath);
      process.exit(1);
    }
    files = [htmlPath];
  } else {
    // 校验所有
    const dirs = fs.readdirSync(DIST_DIR, { withFileTypes: true });
    files = dirs
      .filter((d) => d.isDirectory())
      .map((d) => path.join(DIST_DIR, d.name, "index.html"))
      .filter((f) => fs.existsSync(f));
  }

  if (files.length === 0) {
    console.log("没有需要校验的 HTML 文件");
    return;
  }

  let passed = 0;
  let failed = 0;

  for (const file of files) {
    const content = fs.readFileSync(file, "utf-8");
    // 检测是否为瑞士风
    const isSwiss = content.includes("swiss") || content.includes("data-layout");

    if (isSwiss && fs.existsSync(VALIDATOR)) {
      console.log("校验: %s (瑞士风)", path.relative(DIST_DIR, file));
      try {
        execSync(`node "${VALIDATOR}" "${file}"`, { stdio: "inherit" });
        console.log("  ✓ 通过\n");
        passed++;
      } catch {
        console.log("  ✗ 未通过\n");
        failed++;
      }
    } else if (isSwiss) {
      console.log("跳过校验（未找到校验器）: %s", file);
    } else {
      console.log("跳过校验（非瑞士风）: %s", file);
      passed++;
    }
  }

  console.log("=== 结果: %d 通过, %d 失败 ===", passed, failed);
  if (failed > 0) process.exit(1);
}

main();
