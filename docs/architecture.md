# How the blog is built

Astro builds both editions as static HTML. GitHub Pages serves `dist/`. The browser handles navigation, history and scroll restoration.

## From source to URL

The [collection loader](../src/content.config.ts) keeps the file extension in the entry ID so a `.md` file can’t silently replace a `.mdx` file. The [schema](../src/publishing/schema.ts) validates frontmatter. [The publishing code](../src/publishing/entries.ts) checks for duplicate filenames and slugs before removing drafts. It sorts entries newest first, breaking ties by file ID.

The [page routes](../src/pages) use the language folder and slug for the [public URL](writing.md#translate-without-changing-a-link). The filename pairs translations. Formatting dates in UTC keeps the publication day consistent across time zones.

- [Document](../src/layouts/Document.astro) sets the language, canonical URL, alternate links and article metadata. The language chooser lists both RSS feeds. Each edition lists its own.
- [Page](../src/layouts/Page.astro) adds navigation. When an article has no published translation, the language switch leads to the other edition’s home page.
- [Article](../src/layouts/Article.astro) keeps the byline and summary with the body for reader modes. Related articles sit outside the article.

For a new topic, define the ID in the schema and translate its label in [English](../src/i18n/en.ts) and [Simplified Chinese](../src/i18n/zh-hans.ts). Astro generates a topic page only in editions with published articles on that topic.

## Build-time rendering

[Astro](../astro.config.ts) uses Sätteri for Markdown and MDX. Register Expressive Code before MDX so it handles both formats. When upgrading `@astrojs/markdown-satteri`, check that the direct `satteri` dependency still matches its supported range.

- [Note anchors](../src/publishing/markdown/anchors.ts) use [collection metadata](https://astro.build/blog/astro-750/#experimental-collection-metadata) to identify notes. The plugin prefixes heading and footnote IDs with `{slug}--` and rewrites local links so notes can share a page.
- [Diagrams](../src/publishing/markdown/diagrams.ts) render as inline SVG. Each diagram uses the entry slug and a sequence number to keep marker and accessibility IDs unique.
- The [math plugin](../src/publishing/markdown/math.ts) converts TeX to MathML. Only pages with formulas load the math stylesheet.
- [Share images](../src/publishing/social-image.ts) use the same [Inter file](../src/publishing/fonts.ts) as the site. Takumi loads Noto Sans SC subsets only during the build. When updating Inter, check the [font notices](../public/third-party-notices.txt) against the package and font file.

## In the browser

[BeforePaint](../src/components/BeforePaint.astro) applies the saved theme before the first paint and pairs visible headlines for [page transitions](design.md#movement).

Pagefind indexes rendered articles and notes, including code and captions. Run `pnpm build` to refresh the index after editing content.

The [search dialog](../src/components/Search.astro) loads Pagefind on first use. Keep announcements inside the modal because the rest of the document becomes inert. The [input handler](../src/components/search.ts) cancels pending searches during text composition.

## Checks and deployment

`pnpm build` and `pnpm check` force a content sync. Otherwise, Astro can reuse cached entries after a change to the schema or a Markdown plugin. `pnpm verify` uses the types generated during the build.

TypeScript 7 uses the [Astro mapper](../tsconfig.astro.json) to check templates alongside [app code](../src/tsconfig.json). Only this step enables `--runExternalCode`. The [root project](../tsconfig.json) checks configuration and tests.

`pnpm lint` runs Oxlint on standalone scripts, ESLint on Astro components and their inline scripts, and Stylelint on CSS. The [package aliases](../package.json) keep `tsc` on TypeScript 7 while providing the TypeScript 6 API that typescript-eslint needs.

The [Pages workflow](../.github/workflows/deploy.yml) runs [`pnpm verify`](../README.md#check-a-change) on pull requests and pushes to `main`. A successful push or manual run on `main` deploys that same build.
