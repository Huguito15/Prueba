"use client";

import { useEffect } from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { getRememberedLocale, LOCALE_REDIRECT_FLAG } from "@/lib/locale-storage";

export function LocaleSync() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (sessionStorage.getItem(LOCALE_REDIRECT_FLAG)) return;
    sessionStorage.setItem(LOCALE_REDIRECT_FLAG, "1");

    const remembered = getRememberedLocale();
    if (remembered && remembered !== locale) {
      router.replace(pathname, { locale: remembered });
    }
    // Solo se comprueba una vez por pestaña: recordar un idioma no debe
    // competir con una navegación explícita a otro idioma en la misma sesión.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
