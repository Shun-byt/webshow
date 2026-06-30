# Webshow

聚合各项目输出结果，通过 guizang-ppt-skill 排版生成单文件 HTML 网页，自动部署到 Vercel。

## 核心工作流

`	ext
项目输出 -> content.md + 配图
               ↓
      Codex + guizang-ppt-skill
               ↓
      单文件 HTML -> dist/
               ↓
      Git push -> Vercel 部署
`

## 快速开始

`ash
# 1. 创建新项目入口
node scripts/init-project.js <project-name>

# 2. 编辑 content.md 填写内容
# 编辑 projects/<project-name>/content.md

# 3. 生成（解析 content.md，输出生成指令）
node scripts/generate.js <project-name>

# 4. 在 Codex 中读取 .generate.json，按 guizang-ppt-skill 流程生成 HTML
#    输出保存到 dist/<project-name>/index.html

# 5. 更新索引
node scripts/build-index.js

# 6. 提交并部署
git add .
git commit -m "add <project-name>"
git push
`

## 风格选择

| 内容类型 | 风格 | 主题 |
|---------|------|------|
| 技术/数据/AI 产品/分析 | 瑞士国际主义 (B) | IKB 蓝/柠檬黄/柠檬绿/安全橙 |
| 人文/叙事/商业发布 | 电子杂志风 (A) | 5 套预设主题 |

## 目录结构

`	ext
webshow/
  projects/             # 项目原始数据
    <name>/
      content.md        # YAML frontmatter + Markdown
      images/           # 配图
  dist/                 # 生成的 HTML（Vercel 部署目录）
    index.html          # 索引页
    api/projects.json   # 项目列表
    <name>/index.html   # 项目 deck
  scripts/              # 构建脚本
    generate.js         # 解析 content.md -> 生成指令
    init-project.js     # 脚手架新项目
    build-index.js      # 更新索引数据
    validate.js         # 质量校验
  vercel.json           # Vercel 配置
`

## CI/CD

push 到 main/master 时自动触发 GitHub Actions 部署到 Vercel。
需要在 GitHub Secrets 中设置:
- VERCEL_TOKEN
- VERCEL_ORG_ID
- VERCEL_PROJECT_ID