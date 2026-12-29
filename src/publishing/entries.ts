import type { CollectionEntry } from "astro:content";
import { isLocale, type Locale } from "../i18n/locales";

type Entry = CollectionEntry<"posts" | "notes">;
export type Post = CollectionEntry<"posts"> & { locale: Locale; key: string };
export type Note = CollectionEntry<"notes"> & { locale: Locale; key: string };

export const newestFirst = (a: Entry, b: Entry) =>
  b.data.publishedAt.getTime() - a.data.publishedAt.getTime() || a.id.localeCompare(b.id, "en");

/** Pairs translations by filename and reserves public URLs even for drafts. */
export function published<T extends Entry>(entries: readonly T[], locale?: Locale) {
  const files = new Set<string>();
  const slugs = new Set<string>();
  return entries
    .map((entry) => {
      const file = entry.id.replace(/\.mdx?$/, "");
      const [folder, key, ...rest] = file.split("/");
      if (!isLocale(folder) || !key || rest.length)
        throw new Error(
          `Expected a language directory and filename in ${entry.collection}/${entry.id}`,
        );

      const slug = `${folder}/${entry.data.slug}`;
      if (files.has(file)) throw new Error(`Duplicate translation in ${entry.collection}: ${file}`);
      if (slugs.has(slug)) throw new Error(`Duplicate slug in ${entry.collection}: ${slug}`);
      files.add(file);
      slugs.add(slug);
      return { ...entry, locale: folder, key };
    })
    .filter((entry) => !entry.data.draft && (!locale || entry.locale === locale))
    .sort(newestFirst);
}

export const postUrl = (post: Post) => `/${post.locale}/posts/${post.data.slug}/`;
export const noteUrl = (note: Note) => `/${note.locale}/notes/#${note.data.slug}`;

export function articleLinks(post: Post, posts: readonly Post[]) {
  const translation = posts.find((other) => other.key === post.key && other.locale !== post.locale);
  const edition = posts.filter((other) => other.locale === post.locale);
  const related = edition.filter(
    (other) => other.id !== post.id && other.data.tags.some((tag) => post.data.tags.includes(tag)),
  );
  if (related.length) return { translation, more: related.slice(0, 2) };

  const index = edition.findIndex((other) => other.id === post.id);
  const adjacent = edition[index + 1] ?? edition[index - 1];
  return { translation, more: adjacent ? [adjacent] : [] };
}
