# Academic Portfolio

个人简介、实习经历和论文列表由 Astro 构建，内容保存在 Markdown 文件中。

## 本地运行

```bash
npm ci
npm run dev
```

运行 `npm run build` 生成 `dist/`。GitHub Pages 部署配置位于 `.github/workflows/deploy.yml`。

## 修改简介和头像

编辑 `src/content/profile/home.md`。Markdown 正文显示为个人简介，开头的字段提供姓名、网页标题、描述、头像和联系入口。头像与简历文件放在 `public/`。GitHub、Google Scholar 和 CV 均为可选入口。

## 修改论文

编辑 `src/content/publications/publications.md` 的 `items` 数组。

```yaml
items:
  - title: "Paper Title"
    authors: "First Author, Your Name*, Third Author"
    equalContribution: true
    venue: "ICML"
    year: 2026
    category: "agent"
    paper: "https://arxiv.org/abs/..."
    code: "https://github.com/..."
```

论文按研究方向分为 Agents（`agent`）、Language Models（`language`）和 AI for Music（`music`）。各组内按年份倒序，同年论文沿用文件里的顺序。与简介姓名匹配的作者会加粗。可以用 `*` 标出共同一作，再设置 `equalContribution: true`。支持可选的 `paper`、`code` 和 `talk` 链接。

## 修改实习经历

编辑 `src/content/experiences/experiences.md`。主页按文件中的顺序展示标为 `type: "internship"` 的条目。每条填写机构、职位和时间，地点和简介为可选。

## 修改样式

在 `tailwind.config.mjs` 调整配色与字体。全局规则在 `src/styles/global.css`，简介和论文的布局分别位于 `src/components/Hero.astro` 与 `src/components/Research.astro`。
