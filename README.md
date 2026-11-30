# daelious.github.io

Personal site & blog. Built with [Jekyll](https://jekyllrb.com/) and deployed automatically by GitHub Pages.

## Editing

| What | Where |
| --- | --- |
| Name, bio line, social links, "now" list | `_config.yml` |
| Projects (AI, DevOps, games, music) | `_data/projects.yml` |
| About / Now pages | `about.md`, `now.md` |
| Blog posts | `_posts/YYYY-MM-DD-title.md` |
| Styles | `assets/css/main.css` |

### New post

```markdown
---
title: "My post title"
description: "One-line summary shown on cards and in link previews."
tags: [ai, devops]
---

Write in Markdown here.
```

## Local preview

```bash
bundle install
bundle exec jekyll serve --livereload
# open http://localhost:4000
```

## Deploying

In the repo's **Settings → Pages**, set the source to **Deploy from a branch**, branch `main`, folder `/ (root)`.
Every push to `main` rebuilds the site.
