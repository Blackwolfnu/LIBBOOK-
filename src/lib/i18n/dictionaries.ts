import { en, type Dictionary } from "@/lib/i18n/en";
import { hi } from "@/lib/i18n/hi";
import type { Locale } from "@/lib/i18n/locales";
import { te } from "@/lib/i18n/te";

const dictionaries: Record<Locale, Dictionary> = {
  en,
  te,
  hi,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
