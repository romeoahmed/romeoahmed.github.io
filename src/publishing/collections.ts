import { getCollection } from "astro:content";
import type { Locale } from "../i18n/locales";
import { published } from "./entries";

export async function getPosts(locale?: Locale) {
  return published(await getCollection("posts"), locale);
}

export async function getNotes(locale?: Locale) {
  return published(await getCollection("notes"), locale);
}
