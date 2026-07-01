# Webshow 项目对话备忘

> 最后更新: 2026-07-01

## 已完成事项

### 项目脚手架搭建
- [x] 在 D:\AI\webshow 创建完整项目结构
- [x] 创建 scripts/generate.js — 内容解析+风格检测+生成指令
- [x] 创建 scripts/init-project.js — 快速脚手架新项目
- [x] 创建 scripts/build-index.js — 更新索引数据
- [x] 创建 scripts/validate.js — 集成 guizang-ppt-skill 校验
- [x] 创建 AGENTS.md — Codex 工作指南
- [x] 创建 vercel.json — Vercel 配置 (outputDirectory: dist)
- [x] 创建 .gitignore — 排除 node_modules

### 项目内容
- [x] projects/sample/content.md — 示例技术项目
- [x] projects/essay/content.md — 人文观察示例项目
- [x] projects/webfind/content.md — Webfind 招标数据聚合项目

### 索引页
- [x] dist/index.html — 聚合索引页（只显示有 deck 的项目）
- [x] dist/api/projects.json — 项目列表 API

### 部署基础设施
- [x] .github/workflows/deploy.yml — GitHub Actions 到 Vercel CI/CD
- [x] SSH 密钥对配置到 GitHub (webshow_deploy)
- [x] GitHub 仓库创建: https://github.com/Shun-byt/webshow
- [x] VERCEL_TOKEN Secret 配置到 GitHub Secrets
- [x] Vercel 项目创建并部署成功
- [x] Git remote 配置为 SSH (ssh://git@ssh.github.com:443/Shun-byt/webshow.git)
- [x] SSH config 配置 (~/.ssh/config)

### 已部署的 Deck
- [x] webfind — 南岸区招标项目深度分析报告（来自 _build_html.py 真实输出）
  - 线上: https://webshow-mu.vercel.app/webfind/
  - 源文件: D:\AI\webfind\nanan_bidding_swiss.html

## 关键决策

| 决策 | 结论 |
|------|------|
| 风格选择策略 | 按内容类型自动检测（技术/数据→Swiss B，人文/叙事→杂志 A） |
| 部署平台 | Vercel（静态托管 + 全球 CDN） |
| 项目组织 | 每个项目一个独立 HTML，通过索引页聚合 |
| 配图方案 | 需 Codex 调用 imagegen skill 自动生成 |
| CI/CD | GitHub Actions → Vercel（push 即部署） |
| GitHub 认证 | SSH via port 443（HTTPS 被网络防火墙阻断） |
| Deck 内容原则 | 必须使用项目实际产出的数据，而非描述性介绍 |

## 已踩坑记录

1. 编码问题: PowerShell 5.1 的 Get-Content 以 ANSI 读取 UTF-8 文件导致中文乱码。解决: 用 [System.IO.File]::ReadAllText() 替代
2. Vercel 部署 scope: 需要 --scope shun-shun 参数
3. GitHub HTTPS 不通: 网络防火墙阻断 github.com:443，改用 SSH port 443
4. Deck 内容错误: 手写项目介绍而非项目实际输出数据

## 未完成待办

### P0 — 必须
- [ ] 为 sample 和 essay 项目生成实际的 HTML deck（仅 webfind 有）
- [ ] 用 imagegen skill 为项目生成配图

### P1 — 重要
- [ ] 调整 TECH_KEYWORDS 数组优化风格自动检测精度
- [ ] 为已有 deck 增加配图（通过 imagegen skill 生成 Swiss 风格图片）
- [ ] 验证 sample 和 essay 的完整 HTML 生成流程

### P2 — 增强
- [ ] 索引页增加搜索、标签筛选功能
- [ ] Vercel 绑定自定义域名
- [ ] 添加项目预览截图到索引页卡片
- [ ] 增加项目归档/状态标记
- [ ] 完善 validate.js 校验规则

### P3 — 远期
- [ ] 实时推送通知（招标数据更新提醒）
- [ ] 可视化仪表盘
- [ ] 支持更多数据源

## 重要路径

- 项目根: D:\AI\webshow
- 项目内容: D:\AI\webshow\projects\
- 部署目录: D:\AI\webshow\dist\
- 生成脚本: D:\AI\webshow\scripts\generate.js
- GitHub: https://github.com/Shun-byt/webshow
- Vercel: https://webshow-mu.vercel.app
- SSH key: C:\Users\shunz\.ssh\webshow_deploy
- SSH config: C:\Users\shunz\.ssh\config

## Git 推送命令

```
$env:GIT_SSH_COMMAND = "ssh -i C:/Users/shunz/.ssh/webshow_deploy -o StrictHostKeyChecking=accept-new"
git add -A
git commit -m "msg"
git push
```