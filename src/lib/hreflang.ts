import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export function buildLanguageAlternates(href: string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of routing.locales) {
    languages[locale] = getPathname({ href, locale });
  }
  languages["x-default"] = getPathname({ href, locale: routing.defaultLocale });
  return languages;
}
