export const LOCALES = ["en", "te", "hi"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_COOKIE = "book-radar-locale";

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "English",
  te: "తెలుగు",
  hi: "हिन्दी",
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && LOCALES.includes(value as Locale);
}

export function localeTag(locale: Locale): string {
  if (locale === "te") return "te-IN";
  if (locale === "hi") return "hi-IN";
  return "en-IN";
}
