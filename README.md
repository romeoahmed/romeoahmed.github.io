<img src="public/favicon.svg" alt="" width="52" height="52">

# Romeo Ahmed

_Keep it simple, stupid._

[Read in English](https://romeoahmed.github.io/en/) · [简体中文](https://romeoahmed.github.io/zh-hans/)

A personal blog about programming, mathematics and everyday life. Astro publishes both editions as static HTML on GitHub Pages. You can read the articles, follow the diagrams and switch languages with JavaScript turned off.

## Work locally

Use Node.js 26 and pnpm.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Edit a file in [src/content](src/content). For search and page transitions, run `pnpm build` and then `pnpm preview`. The build creates the Pagefind index.

## Check a change

Install Chromium once, and again when Playwright changes the browser revision.

```sh
pnpm exec playwright install --with-deps --no-shell chromium
pnpm verify
```

`pnpm verify` checks formatting, types and lint rules, builds the site and runs both test projects. GitHub Pages publishes that build after a successful run on `main`.

Run `pnpm test --project=publishing` to check URLs, translations and note links without building the site or installing a browser. After a build, `pnpm test --project=browser` checks reading and search in Chromium.

## Guides

- [Write an article, publish a note or add a translation](docs/writing.md)
- [Review the typography, artwork and motion](docs/design.md)
- [Trace a page from source to deployment](docs/architecture.md)

## Licenses

Website text is licensed under [CC BY-NC-SA 4.0](licenses/CC-BY-NC-SA-4.0.txt). The project code and code examples, including inline snippets, use the [MIT license](LICENSE).

Third-party material retains its own license. See the [notices for fonts, icons and browser scripts](public/third-party-notices.txt).
