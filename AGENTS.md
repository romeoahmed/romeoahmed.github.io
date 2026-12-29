# Working on this blog

Read the guide for the change you are making. [Writing](docs/writing.md) covers content and translations, [design](docs/design.md) covers reading and interaction, and [architecture](docs/architecture.md) explains the build and browser code.

- Preserve published URLs, author attribution and license terms. Use the author's own words for biographical details.
- Keep both editions readable in the HTML. Put shared interface copy in `src/i18n`. Give an interactive example a useful static state and a caption.
- Check upstream documentation and installed types before changing an integration. Prefer platform features and package defaults. Keep effects close to the element that owns them.
- Use concise English in documentation and comments. Explain the reason for a constraint when the code cannot express it.

## Verify

Follow the [setup instructions](README.md#work-locally) and run `pnpm verify` for changes to code, configuration or content. For documentation alone, check formatting and links. Focus new tests on behavior a reader or author depends on.

For visual changes, review the production build with `pnpm preview`. Check English and Chinese, light and dark themes, narrow and wide layouts, keyboard controls and reduced motion. Stop any temporary servers you started. Use `pnpm preview stop` or `pnpm astro dev stop` for background servers.
