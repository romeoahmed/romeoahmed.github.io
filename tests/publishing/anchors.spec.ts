import { createSatteriMarkdownProcessor } from "@astrojs/markdown-satteri";
import { expect, test } from "@playwright/test";
import { select } from "astro-expressive-code/hast";
import { htmlToHast } from "satteri";
import { documentAnchors } from "../../src/publishing/markdown/anchors";

test("a note keeps Chinese section links and both directions of a footnote local", async () => {
  const markdown = await createSatteriMarkdownProcessor({
    syntaxHighlight: false,
    hastPlugins: [documentAnchors],
  });
  const { code } = await markdown.render(
    "[本节](#引文) [另一条](/zh-hans/notes/#defaults)\n\n### 引文\n\n正文[^引文]\n\n[^引文]: 说明。",
    {
      fileURL: new URL("file:///notes/zh-hans/sample.md"),
      frontmatter: { slug: "sample" },
      collection: { name: "notes", type: "build-time", loader: { name: "glob" }, descriptors: {} },
    },
  );

  const note = htmlToHast(code, { fragment: true });
  const heading = select("h3", note)!.properties.id;
  const sectionLink = select("a", note)!.properties.href;
  expect(heading).toBe("sample--引文");
  expect(decodeURIComponent(String(sectionLink))).toBe(`#${heading}`);
  expect(select("a + a", note)?.properties.href).toBe("/zh-hans/notes/#defaults");

  const reference = select("sup a", note)!.properties;
  const footnote = select("li", note)!.properties;
  expect(reference.id).toMatch(/^sample--/);
  expect(footnote.id).toMatch(/^sample--/);
  expect(reference.href).toBe(`#${footnote.id}`);
  expect(select("li a", note)?.properties).toMatchObject({
    href: `#${reference.id}`,
    ariaLabel: "返回正文 1",
  });
});
