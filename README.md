# qervas.github.io

Portfolio for [Shaoxuan (Frank) Yin](https://qervas.github.io/). Built with [Eleventy 3](https://www.11ty.dev/). Source lives in `src/`; the site is compiled to `_site/`.

The public site is a dark studio gallery: an identity column, a glass header, and work as framed renders. The homepage leads with current work: Ohao Engine, ohao-lang, and the open 3D tools and datasets. The master's thesis sits alone below that, and Train of Thought plus the older graphics stay under Earlier. Journal entries at `/posts/` are text notes, list pages do not show per-entry thumbnails.

## Preview locally

```bash
npm install
npx @11ty/eleventy --serve
```

(`npm start` does the same.) Open the URL Eleventy prints (usually `http://localhost:8080/`).

## Pages deploy

Pushes to `master` run [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml): install, `npx @11ty/eleventy`, upload `_site`, deploy with GitHub Pages. Do not commit `_site`.

This is a user site (`qervas.github.io`). In the repo **Settings → Pages**, set the source to **GitHub Actions**.

## Authoring

- **Work** (homepage `/`) is Nunjucks under `src/` + `src/_includes/work/`. Each project also has a short article in `src/work/`, published at `/work/<slug>/`.
- **Journal** is `/posts/`. Add an entry as Markdown in `src/journal/`:

  ```markdown
  ---
  title: Short title
  date: 2026-08-21
  tags: [engine]
  excerpt: One or two sentences for the archive card.
  ---

  Body in Markdown.
  ```

  That becomes `/posts/p/<filename>/`. No `posts.json` and no hand-rolled HTML shell.

- **neural-capture** and **ohao-engine** stay standalone and are copied through to the same URLs.
