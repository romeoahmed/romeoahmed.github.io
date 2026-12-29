import { expect, test } from "@playwright/test";
import { articleLinks, postUrl, published } from "../../src/publishing/entries";
import { publicationSchema } from "../../src/publishing/schema";

const post = (id: string, slug: string, draft = false) => ({
  collection: "posts" as const,
  id,
  data: publicationSchema.parse({
    title: "A title",
    description: "A short introduction.",
    publishedAt: "2026-01-01",
    slug,
    draft,
  }),
});

test("only published counterparts with the same filename become translations", () => {
  const posts = published([
    post("zh-hans/essay.mdx", "second"),
    post("en/another.md", "draft", true),
    post("zh-hans/another.md", "first"),
    post("en/essay.md", "first"),
  ]);
  const translations = posts.map((post) => {
    const { translation } = articleLinks(post, posts);
    return [postUrl(post), translation && postUrl(translation)];
  });
  expect(Object.fromEntries(translations)).toStrictEqual({
    "/en/posts/first/": "/zh-hans/posts/second/",
    "/zh-hans/posts/second/": "/en/posts/first/",
    "/zh-hans/posts/first/": undefined,
  });
});

test("a draft cannot take another entry’s URL or translation key", () => {
  const live = post("en/one.md", "original");
  expect(() => published([live, post("en/two.md", "original", true)])).toThrow(/Duplicate slug/);
  expect(() => published([live, post("en/one.mdx", "other", true)])).toThrow(
    /Duplicate translation/,
  );
});
