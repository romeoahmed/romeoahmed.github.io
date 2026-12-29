import type { APIRoute, InferGetStaticPropsType } from "astro";
import { locales, localeInfo } from "../../i18n/locales";
import { messages } from "../../i18n/messages";
import { getPosts } from "../../publishing/collections";
import { socialImage } from "../../publishing/social-image";
import { site } from "../../site";

export async function getStaticPaths() {
  const posts = await getPosts();
  return [
    {
      params: { path: "cover" },
      props: {
        title: site.author,
        label: locales.map((locale) => localeInfo[locale].label).join(" / "),
      },
    },
    ...locales.map((locale) => ({
      params: { path: locale },
      props: { title: site.author, label: localeInfo[locale].label },
    })),
    ...posts.map(({ data, locale }) => ({
      params: { path: `${locale}/posts/${data.slug}` },
      props: {
        title: data.title,
        label: data.sample ? messages[locale].sample : messages[locale].writing,
      },
    })),
  ];
}

type Props = InferGetStaticPropsType<typeof getStaticPaths>;
export const GET: APIRoute<Props> = ({ props }) => socialImage(props.title, props.label);
