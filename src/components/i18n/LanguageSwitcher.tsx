"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useI18n } from "@/components/i18n/LocaleProvider";
import { setLocale } from "@/lib/i18n/actions";
import { isLocale, LOCALES, LOCALE_LABELS } from "@/lib/i18n/locales";

export default function LanguageSwitcher() {
  const { locale, dict } = useI18n();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <label className="lang-switch">
      <span className="sr-only">{dict.language.label}</span>
      <select
        value={locale}
        disabled={pending}
        aria-label={dict.language.label}
        onChange={(event) => {
          const next = event.target.value;
          if (!isLocale(next) || next === locale) return;
          startTransition(async () => {
            await setLocale(next);
            router.refresh();
          });
        }}
      >
        {LOCALES.map((code) => (
          <option key={code} value={code}>
            {LOCALE_LABELS[code]}
          </option>
        ))}
      </select>
    </label>
  );
}
