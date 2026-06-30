---
title: Webshow 示例项目
subtitle: 一个技术展示的演示
style: auto
theme: auto
slides: 7
image_count: 2
description: "这是一个用 guizang-ppt-skill 生成网页展示的示例项目"
project_url: ""
date: 2026-07
---

# Webshow 展示平台

聚合多个项目的核心产出，生成精美的横向翻页网页，一键部署到互联网。

## 核心能力

- 调用 **guizang-ppt-skill** 生成单文件 HTML
- 自动选择瑞士风或杂志风排版
- 集成 imagegen 自动配图
- CI/CD 自动化部署到 Vercel

## 技术架构

- 项目原始内容存储在 projects/ 目录
- scripts/generate.js 解析并输出生成指令
- Codex agent 根据指令调用 skill 生成 HTML
- 输出到 dist/ 后通过 Git 推送自动部署

## 效果预览

这个 deck 本身就是由 guizang-ppt-skill 生成的。
每个项目独立一个 HTML，通过索引页聚合展示。
