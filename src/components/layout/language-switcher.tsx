"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { trackEvent } from "@/modules/analytics/client";
import { rememberLocale } from "@/lib/locale-storage";

const LOCALE_LABELS: Record<string, string> = {
  es: "ES",
  ca: "CA",
  en: "EN",
};

export function LanguageSwitcher({ className }: { className?: string }) {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className={className}>
      <label className="sr-only" htmlFor="language-switcher">
        {t("language")}
      </label>
      <select
        id="language-switcher"
        value={locale}
        onChange={(e) => {
          const next = e.target.value;
          trackEvent("language_change", { from: locale, to: next });
          rememberLocale(next);
          router.replace(pathname, { locale: next });
        }}
        className="min-h-11 rounded-sm border border-border bg-transparent px-2 text-sm"
      >
        {routing.locales.map((l) => (
          <option key={l} value={l}>
            {LOCALE_LABELS[l]}
          </option>
        ))}
      </select>
    </div>
  );
}
