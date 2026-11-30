# daelious.github.io

Personal site & blog for [keithmeyer.dev](https://keithmeyer.dev). Built with [Astro](https://astro.build) (Node/TypeScript) and deployed to GitHub Pages by GitHub Actions.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321, hot reload
npm run build    # production build into dist/
npm run preview  # serve the production build
```

Requires Node 22+.

## Editing

| What | Where |
| --- | --- |
| Name, email, social links, "now" list | `src/config.ts` |
| Projects (AI, DevOps, games, music) | `src/data.ts` |
| About / Now pages | `src/pages/about.astro`, `src/pages/now.astro` |
| Blog posts | `src/content/blog/*.md` |
| Styles | `src/styles/main.css` |
| Custom domain | `public/CNAME` |

### New post

Create `src/content/blog/my-post.md` (the filename becomes the URL):

```markdown
---
title: "My post title"
description: "One-line summary shown on cards and in link previews."
date: 2026-12-01
tags: [ai, devops]
---

Write in Markdown here.
```

Add `draft: true` to hide a post from the site while you work on it.

## Deploying

In **Settings → Pages**, set **Source** to **GitHub Actions**. Every push to `main` builds and deploys the site.
The custom domain is set by `public/CNAME`; enable **Enforce HTTPS** once the certificate is issued.
