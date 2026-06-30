# Webshow 项目指南

## 项目目标
聚合各项目的输出结果，通过 guizang-ppt-skill 排版生成单文件 HTML 网页，发布到 Vercel 供他人访问。

## 项目结构
webshow/
- projects/ - 各项目原始数据 (content.md + images/)
- dist/ - 生成的 HTML 输出（直接部署到 Vercel）
  - index.html - 聚合索引页
  - pi/projects.json - 项目列表数据
  - <project>/ - 每个项目的独立 HTML
- scripts/ - 构建脚本（generate.js, init-project.js, build-index.js）
- ercel.json - Vercel 配置（outputDirectory = dist）

## 风格选择规则
根据项目内容类型自动选择：
- **瑞士国际主义风格 (Style B)** - 技术/数据/AI 产品/分析方法论/年度总结
  - 主题: IKB 蓝（默认）、柠檬黄、柠檬绿、安全橙
- **电子杂志风格 (Style A)** - 人文分享/行业观察/叙事/商业发布
  - 主题: 5 套预设（从 themes.md 中选择）

## content.md 格式
`yaml
---
title: 项目名称
subtitle: 副标题
style: auto     # auto / a(杂志风) / b(瑞士风)
theme: auto     # auto / ikb / lemon-yellow / lemon-green / safety-orange
slides: 8       # 建议页数
image_count: 2  # 需要的配图数量
description: "一句话描述"
project_url: "" # 可选：项目链接
date: 2026-07
---
正文 Markdown 从这里开始...
`

## 生成流程
1. 
ode scripts/generate.js <project> - 解析 content.md，输出 .generate.json
2. Codex 读取 .generate.json 和 content.md，按 guizang-ppt-skill 流程生成 HTML
3. HTML 保存到 dist/<project>/index.html
4. 
ode scripts/build-index.js - 更新索引数据

## 质量守则
- 瑞士风 (Style B)：正文页只能用 S01-S22，每个 section 必须有 data-layout="Sxx"
- 字号下限：正文 >= 18px, caption >= 14px
- 不要自定义 hex 颜色，只能从预设主题中选
- 瑞士风生成后必须运行 validate-swiss-deck.mjs 校验