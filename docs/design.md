# Designing for reading

Give the headline and vermilion disc room on the home page. On an article page, keep the title, summary, date and byline together so the reader can move straight into the opening paragraph.

## Type and color

[The palette](../src/styles/tokens.css) has two reds. Use `--vermilion` for artwork and `--color-accent` for links and focus indicators. Check contrast on the surface where each appears, including code blocks and search results.

Inter sets Latin text in headings and navigation. English prose uses local serif fonts and code uses system monospace fonts.

Chinese prose uses shorter lines and more space between them. Let the browser choose Chinese glyphs through `sans-serif`. Keep `lang="zh-Hans"` on Chinese pages and mark language changes on individual links. Screen readers also use these tags for pronunciation.

Adjust [prose styles](../src/styles/prose.css) within `@scope` to keep highlighted code independent. Check where headings wrap. In Chinese, look for punctuation stranded at the start of a line and uneven spacing around Latin text and numbers. See [W3C’s Chinese layout requirements](https://www.w3.org/TR/clreq/).

## Reader modes

Keep the headline separate from the summary. In Firefox Reader View, check that the Chinese title appears once and the byline is visible. Wrap the [contents list](../src/components/Contents.astro) in an `aside` so Reader View omits it and keeps the article’s expandable sections.

The [code renderer](../src/publishing/markdown/code.ts) preserves literal newlines because reader modes may strip line wrappers.

Give each figure a visible caption. Safari Reader can omit an inline diagram without one. Put interactive controls in a form and keep the explanation outside it so the example still makes sense when controls disappear.

## Movement

The [cover](../src/components/artwork/Cover.astro) and share images use the same [geometry](../src/components/artwork/geometry.ts). The gap in the disc lines up with the small mark. A diagonal wipe follows that gap on wide screens. In a single column, the disc fades with the page to avoid crossing the text.

[Page transitions](../src/styles/transitions.css) pair visible headlines by slug within one edition. Keep the first line anchored at the top left as the title changes width. Unrelated headlines should fade separately.

With reduced motion, keep the disc still and navigation immediate. The [motion example](../src/content/embeds/easing/Easing.astro) keeps its slider and hides playback.

## Check the production build

Run `pnpm build` and `pnpm preview`. Check both editions in light and dark themes.

1. Try a wide window, then 320 CSS pixels and enlarged text. Check the contents list, menus, formulas and tables. A wide block should scroll independently of the page.
2. Open an article from a scrolled list. Follow a footnote and its return link. Navigate back to the list and check the scroll position. Watch for overlapping titles, then repeat with reduced motion.
3. Use the keyboard to skip navigation, open the contents, change the theme and search. Press Escape to return focus to the search button. Try ⌘K or Ctrl+K from a link and check that Escape returns focus to that link.
4. With a Chinese input method, start a second character immediately after committing the first. Unfinished pinyin should stay out of the query.
5. Check the controls in forced colors. With JavaScript off, follow the translation link and read the diagrams. In reader mode, inspect the byline, code line breaks, captions and formulas.
6. In [The shape of a pause](../src/content/posts/en/animation-easing.mdx), move the slider to the end and open print preview. The graph should match the caption, with the markers at 50% and 87.5%. The collapsed derivation should print in full.

Stop the server with `pnpm preview stop`.
