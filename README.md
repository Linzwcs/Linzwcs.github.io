# Academic Portfolio Theme

一个基于 Astro 和 Tailwind CSS 的 Markdown 驱动学术主页主题。页面样式与内容分离；日常更新只需要编辑 `src/content/` 中的 Markdown 文件。

## 本地运行

```bash
npm install
npm run dev
```

生产构建：

```bash
npm run build
```

## 内容目录

```text
src/content/
├── profile/home.md
├── publications/publications.md
├── projects/projects.md
├── updates/updates.md
├── experiences/experiences.md
├── awards/awards.md
├── services/services.md
└── music/music.md
```

每个板块只有一个 Markdown 文件。条目集中写在 frontmatter 的 `items` 数组中，页面顺序就是文件内从上到下的顺序；调整顺序时移动完整的 `- ...` 条目块即可，所有板块都不再使用 `order`。

## 修改个人简介

编辑 `src/content/profile/home.md`：

```md
---
siteTitle: "Your Name — Research Areas"
description: "A short description for search engines."
name: "Your Name"
role: "Ph.D. Student"
institution: "University"
avatar: "/avatar.jpg"
email: "you@example.com"
github: "https://github.com/username"
scholar: "https://scholar.google.com/..."
cv: "/cv.pdf"
bilibili: "https://space.bilibili.com/..."
projectsIntro: "A short introduction to your projects."
beyondIntro: "Your interests beyond research."
footerText: "Research, code, and music."
---

Write your biography here with **normal Markdown**.
```

将头像和 CV 放入 `public/`。没有 CV 时删除 `cv` 字段，页面会自动隐藏入口。

## 修改论文

编辑 `src/content/publications/publications.md`，在 `items` 中添加或移动条目：

```md
---
items:
  - title: "Paper Title"
    authors: "First Author, Your Name*, Third Author"
    equalContribution: true
    venue: "ICML"
    year: 2026
    category: "agent"
    featured: true
    paper: "https://arxiv.org/abs/..."
    code: "https://github.com/..."
---
```

`category` 仅使用以下三个值，页面固定按此顺序展示：

1. `agent` → Agents
2. `language` → Language Models
3. `music` → Music

`paper`、`code`、`talk` 都是可选字段。`authors` 中与 profile `name` 完全一致的作者会自动加粗；共同一作可在姓名后加 `*`，并设置 `equalContribution: true`。

设置 `featured: true` 后，论文还会出现在紧凑的 Selected Publications 区域。

## 修改项目

编辑 `src/content/projects/projects.md`。每个项目是 `items` 中的一个条目：

```md
---
items:
  - title: "Project Name"
    status: "In development"
    description: "One or two sentences describing the project."
    links:
      - label: "Project"
        url: "https://example.com/project"
      - label: "Paper"
        url: "https://arxiv.org/abs/..."
      - label: "Code"
        url: "https://github.com/..."
---
```

每个项目会自动占据单独一行。`links` 可以自由增删；删除项目时直接删除对应的完整条目块。

## 其他内容格式

- `experiences.md`：`organization`、`role`、`date`、可选 `location`、`type: research|education`、可选 `description`。
- `awards.md`：`title`、`award`、`year`。
- `services.md`：`title`、可选 `role`、`description`。
- `music.md`：`title`、`type`、`platform`、`url`、可选 `cover` 和 `description`。
- `updates.md`：`date`、`text` 和可选 `links`。

字段校验集中在 `src/content.config.ts`。写错字段或类型时，Astro 构建会直接指出对应 Markdown 文件。

## 修改主题

配色与字体位于 `tailwind.config.mjs`：

- `paper`：页面背景
- `surface`：图片和局部表面
- `ink`：主文字
- `sub`：次级文字
- `primary`：venue 与链接强调色
- `line`：分隔线

页面组件位于 `src/components/`。GitHub Pages 部署配置位于 `.github/workflows/deploy.yml`。

字体通过 Fontsource 随站点本地打包：正文使用 Inter Variable，标题使用 Source Serif 4 Variable，年份与状态使用 IBM Plex Mono；部署后不依赖外部字体服务。
