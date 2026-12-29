import rss from "@astrojs/rss";
import type { APIRoute, InferGetStaticParamsType } from "astro";
import { localePaths, localeInfo } from "../../i18n/locales";
import { messages } from "../../i18n/messages";
import { getPosts, getNotes } from "../../publishing/collections";
import { newestFirst, noteUrl, postUrl } from "../../publishing/entries";
import { site } from "../../site";

export const getStaticPaths = localePaths;
type Params = InferGetStaticParamsType<typeof getStaticPaths>;

export const GET: APIRoute<{}, Params> = async ({ params: { locale }, url }) => {
  const [posts, notes] = await Promise.all([getPosts(locale), getNotes(locale)]);
  const t = messages[locale];
  return rss({
    title: `${site.author} — ${localeInfo[locale].label}`,
    description: t.description,
    site: new URL(`/${locale}/`, site.url),
    items: [...posts, ...notes].sort(newestFirst).map((entry) => ({
      title: entry.data.sample ? `[${t.sample}] ${entry.data.title}` : entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.publishedAt,
      categories: entry.data.tags.map((tag) => t.tags[tag]),
      // Absolute URLs preserve short note fragments during RSS normalization.
      link: new URL(entry.collection === "notes" ? noteUrl(entry) : postUrl(entry), site.url).href,
    })),
    xmlns: { atom: "http://www.w3.org/2005/Atom" },
    customData: `<language>${localeInfo[locale].tag}</language>
      <atom:link href="${url.href}" rel="self" type="application/rss+xml" />`,
  });
};
