# Writing

Choose [posts](../src/content/posts) for an article with its own page or [notes](../src/content/notes) for a short entry on a shared page. Use Markdown for prose and MDX when you need to import a component or an image.

## Start a draft

Save the file directly under `en/` or `zh-hans/`. Here’s a draft for `src/content/posts/en/a-small-observation.md`.

```md
---
title: A small observation
description: Why the last few pixels of a movement are worth watching.
slug: a-small-observation
publishedAt: "2026-09-13"
draft: true
---

Slide a book across a desk. Watch your hand just before it stops.
```

The first four fields are required. Write a description that makes sense on its own in the RSS feed. Quote dates as `YYYY-MM-DD`.

**A future date won’t delay publication.** Use `draft: true` to hide a piece from the site. Remove it locally to preview with `pnpm dev`, then restore it before committing unfinished work. Anyone with repository access can still read the draft.

- `updatedAt` displays a revision date on articles. It must be on or after `publishedAt`.
- `tags: [design, web]` adds RSS categories. Only articles appear on topic pages. Choose distinct [tag IDs](../src/publishing/schema.ts).
- `sample: true` labels a published example. It still appears in search and RSS.

## Translate without changing a link

Pair translations by filename within the same collection. The extension can differ. Each edition has its own `slug`, which sets the public URL.

| File under `src/content/`                                                         | Public URL                         |
| --------------------------------------------------------------------------------- | ---------------------------------- |
| [posts/en/reading-space.mdx](../src/content/posts/en/reading-space.mdx)           | `/en/posts/a-quieter-web/`         |
| [posts/zh-hans/reading-space.mdx](../src/content/posts/zh-hans/reading-space.mdx) | `/zh-hans/posts/a-place-to-think/` |
| [notes/en/defaults.md](../src/content/notes/en/defaults.md)                       | `/en/notes/#defaults`              |

Write slugs in lowercase ASCII letters and digits, with single hyphens between words. Keep published slugs stable. Within a folder, even drafts reserve their slug and filename. `example.md` and `example.mdx` count as duplicates.

## Structure the piece

The template supplies the title. Start article sections with `##`. Two or more level-two headings create a contents list. Note titles already use `##`, so start note sections with `###`.

Within a note, use ordinary heading links and footnotes. To link to another note, use its full path and fragment, such as `/en/notes/#defaults`. Keep raw HTML IDs and equation labels unique across the page. The site reserves IDs beginning with `site:`.

### Code and mathematics

Start a code block with a language identifier. For example, `ts title="position.ts" {4}` labels a TypeScript example and highlights line four. Add `showLineNumbers` when referring to specific lines.

Use `$…$` inline or put each `$$` on its own line for display math. Macros apply to one file. Link to `\label{ease}` with `[the cubic](#ease)` for a reference that works without JavaScript. Automatic references such as `\eqref{ease}` require JavaScript.

### Figures, flowcharts and experiments

Keep images in [assets](../src/content/assets). The [reading example](../src/content/posts/en/reading-space.mdx) shows how to use `Figure`. Describe the image in `alt` and explain what to notice in the caption.

The site supports Mermaid flowcharts only. Put a plain-text caption after `mermaid` and describe the flow in `accDescr`.

````md
```mermaid A note can become an article years later.
flowchart LR
  accTitle: Revisiting a note
  accDescr: An observation becomes a note. Reading it later may lead to an article.
  A[Observation] --> B[Note] --> C[Article]
```
````

Review MDX imports before use because they run at build time. Keep an experiment’s code, styles and translations together in [embeds](../src/content/embeds). The [motion example](../src/content/embeds/easing/Easing.astro) takes a locale and shows a useful comparison even without JavaScript.

## Before publishing

Run [`pnpm verify`](../README.md#check-a-change), then `pnpm preview`. Follow the translation and section links, search for a phrase and check the entry in `/{locale}/rss.xml`. For articles, inspect `/og/{locale}/posts/{slug}.png` for cropped titles. Stop the preview with `pnpm preview stop`.
