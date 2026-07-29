import { defineRouting } from "next-intl/routing";

export const locales = ["es", "ca", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: "as-needed",
  // El castellano es el idioma principal del sitio (sección 9 del encargo):
  // "/" debe mostrar siempre castellano por defecto, sin negociar el idioma
  // a partir de la cabecera Accept-Language del navegador. El cambio de
  // idioma es siempre una acción explícita del usuario.
  localeDetection: false,
});
