# personal-site

Elinor 的個人網站。Astro 5 + MDX + Content Collections，部署在 GitHub Pages。

網址：https://elinor-248.github.io/personal-site/

## 起手式

```bash
cd personal-site
npm install   # 第一次
npm run dev   # 開發 → http://localhost:4321/personal-site/
npm run build # 打包到 dist/
npm run preview # preview 打包後產物
```

## 結構

```
personal-site/
├── astro.config.mjs         # site / base 設定、Markdown 路徑自動補 base
├── .github/workflows/
│   └── deploy.yml           # push 到 main 自動部署 GitHub Pages
├── src/
│   ├── content/
│   │   ├── config.ts        # writing + projects collection schema
│   │   ├── writing/         # 文章
│   │   └── projects/        # 作品 case study
│   ├── data/site.ts         # 個人資料、履歷、介面文字
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/               # /, /about, /now, /resume, /contact, /articles, /projects
│   ├── styles/global.css
│   └── utils/url.ts         # withBase()：站內連結補上 /personal-site
└── public/                  # 靜態檔（圖片、影片、resume.pdf、favicon）
```

## 站內連結怎麼寫

網站部署在子路徑 `/personal-site` 底下：

- **`.astro` 檔**：站內連結一律用 `withBase()`，例如 `href={withBase('/articles')}`、`src={withBase('/images/xxx.png')}`。直接寫 `href="/articles"` 上線後會 404。
- **Markdown 內文、frontmatter 的 `image`**：照常寫 `/images/...`、`/videos/...`，build 時會自動補上 base。

## 寫一篇新文章

在 `src/content/writing/` 建一份 `.md` 或 `.mdx`，檔名就是網址 slug（小寫英文加連字號）：

```markdown
---
title: "你的標題"
titleEn: "English title"   # 選填
description: "一句話描述，會出現在列表頁與 meta"
descriptionEn: "..."       # 選填
pubDate: 2026-06-20
tags: ["策略"]
image: "/images/writing/<slug>/cover.jpg"   # 選填
draft: false
---

正文…
```

- 圖片放 `public/images/writing/<slug>/`，內文用 `![](/images/writing/<slug>/xxx.jpg)` 引用。
- 英文版：另建 `<slug>.en.md`，frontmatter 加 `slug: "<slug>-en"`，網站會自動配對成中英切換。

## 寫一份 Project case study

在 `src/content/projects/` 建一份 `.md`：

```markdown
---
title: "專案名"
summary: "一句話"
tag: 研究  # 研究 / 工具 / 接案
status: 進行中  # 進行中 / 已上線 / 已封存
pubDate: 2026-06-20
image: "/images/projects/<slug>/cover.png"  # 選填
live: https://example.com  # 選填
repo: https://github.com/elinor-248/xxx  # 選填
---

正文…
```

Demo 影片放 `public/videos/projects/<slug>/demo.mp4`，內文開頭加：

```html
<video controls src="/videos/projects/<slug>/demo.mp4" style="width:100%;border-radius:8px;"></video>
```

## 部署

push 到 `main` 就會由 GitHub Actions 自動 build 並部署（約 1–2 分鐘），進度看 repo 的 Actions 分頁。

```bash
git add .
git commit -m "新增文章：xxx"
git push
```

### 影片注意事項

GitHub 單檔上限 100MB，影片放進 `public/videos/` 前先壓縮（原始 `.mov` 備份在 `originals-backup/videos/`，不會推上 GitHub）：

```bash
ffmpeg -i 原始檔.mov -vcodec libx264 -crf 28 -preset slow -vf "scale='min(1280,iw)':-2" -movflags +faststart -an 輸出檔.mp4
```

## 待補

- About 頁等 11 題訪談題目回完
- Projects case study 個別頁面（先 systex 跟 notelink）
- 個人照、各專案 Hero 截圖
