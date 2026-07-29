import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { services } from "@/modules/content/data/services";
import { portfolioProjects } from "@/modules/content/data/portfolio";
import { articles } from "@/modules/content/data/articles";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const STATIC_PATHS = [
  "",
  "/estudio",
  "/servicios",
  "/proyectos",
  "/proceso",
  "/estimador",
  "/consulta",
  "/contacto",
  "/cuestionario",
  "/journal",
  "/preguntas-frecuentes",
  "/aviso-legal",
  "/privacidad",
  "/cookies",
  "/accesibilidad",
];

function localizedPath(locale: string, path: string) {
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
  return `${SITE_URL}${prefix}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const dynamicPaths = [
    ...services.map((s) => `/servicios/${s.slug}`),
    ...portfolioProjects.map((p) => `/proyectos/${p.slug}`),
    ...articles.map((a) => `/journal/${a.slug}`),
  ];

  const allPaths = [...STATIC_PATHS, ...dynamicPaths];

  return allPaths.map((path) => ({
    url: localizedPath(routing.defaultLocale, path),
    lastModified: new Date(),
    alternates: {
      languages: Object.fromEntries(
        routing.locales.map((locale) => [locale, localizedPath(locale, path)])
      ),
    },
  }));
}
