export const locales = ["en", "zh-hans"] as const;
export type Locale = (typeof locales)[number];

export const localeInfo = {
  en: { tag: "en", label: "English", other: "zh-hans" },
  "zh-hans": { tag: "zh-Hans", label: "简体中文", other: "en" },
} as const satisfies Record<Locale, { tag: string; label: string; other: Locale }>;

export interface Alternate {
  locale: Locale;
  url: string;
}

export const isLocale = (value: unknown): value is Locale =>
  locales.some((locale) => locale === value);

export function documentLocale(url: URL | undefined): Locale {
  const folder = url?.pathname.split("/").at(-2);
  return isLocale(folder) ? folder : "en";
}

export const localePaths = () =>
  locales.map((locale) => ({ params: { locale }, props: { locale } }));

export const editions = (path = "") =>
  locales.map((locale) => ({ locale, url: `/${locale}/${path}` }));

// An authored calendar date should read the same in every time zone.
export const dateLabel = (date: Date, locale: Locale) =>
  new Intl.DateTimeFormat(localeInfo[locale].tag, {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
