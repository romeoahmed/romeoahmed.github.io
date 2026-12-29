import { createSatteriMarkdownProcessor } from "@astrojs/markdown-satteri";
import { expect, test } from "@playwright/test";
import { documentAnchors } from "../../src/publishing/markdown/anchors";

test("a note keeps Chinese section links and both directions of a footnote local", async () => {
  const markdown = await createSatteriMarkdownProcessor({
    syntaxHighlight: false,
    hastPlugins: [documentAnchors],
  });
  const { code } = await markdown.render(
    "[本节](#引文) [另一条](#other)\n\n### 引文\n\n正文[^引文]\n\n[^引文]: 说明。",
    {
      fileURL: new URL("file:///notes/zh-hans/sample.md"),
      frontmatter: { slug: "sample" },
      collection: { name: "notes", type: "build-time", loader: { name: "glob" }, descriptors: {} },
    },
  );

  const label = encodeURIComponent("引文");
  expect(code).toContain('id="sample--引文"');
  expect(code).toContain(`href="#sample--${label}"`);
  expect(code).toContain('href="#other"');
  for (const id of [`sample--user-content-fn-${label}`, `sample--user-content-fnref-${label}`]) {
    expect(code).toContain(`id="${id}"`);
    expect(code).toContain(`href="#${id}"`);
  }
});
