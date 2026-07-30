# CONTENT.md — Dónde editar cada tipo de contenido

Este documento indica, para cada tipo de contenido del sitio, en qué
archivo se edita. La mayor parte del contenido editorial vive en módulos
TypeScript tipados bajo `src/modules/content/data/`, no en la base de
datos, por razones de rendimiento (páginas estáticas en build) y de
control editorial (revisión en pull request, sin depender de un CMS).

## Resumen rápido

| Contenido | Archivo | Notas |
|---|---|---|
| Datos del negocio (teléfono, direcciones, horario, equipo) | `src/lib/business.ts` | Usado en header, footer, estudio, contacto |
| Servicios (6) | `src/modules/content/data/services.ts` | Slugs deben coincidir con las rutas `/servicios/[slug]` |
| Proyectos de portfolio (8) | `src/modules/content/data/portfolio.ts` | Slugs deben coincidir con `/proyectos/[slug]` |
| Testimonios | `src/modules/content/data/testimonials.ts` | `projectRef` enlaza opcionalmente a un proyecto |
| Preguntas frecuentes | `src/modules/content/data/faq.ts` | Agrupadas por `category` |
| Artículos del journal (10) | `src/modules/content/data/articles.ts` | Contenido estructurado en `sections` + `faqs` |
| Textos de interfaz (nav, footer, botones, estados, cookies) | `messages/es.json`, `messages/ca.json`, `messages/en.json` | Ver sección de traducciones |
| Textos de la home y de contacto | `messages/{es,ca,en}.json` (namespaces `home`, `contact`) | Únicas páginas de contenido largo ya traducidas a los 3 idiomas |
| Textos legales | `src/app/[locale]/(site)/{aviso-legal,privacidad,cookies,accesibilidad}/page.tsx` | Revisar con un profesional antes de producción |
| Imágenes | Centralizadas como URLs dentro de cada archivo de datos anterior | Ver sección de imágenes |
| SEO (metadatos por página) | `export const metadata` / `generateMetadata` en cada `page.tsx` | Cada página pública tiene su propio title/description |

## Servicios

Editar `src/modules/content/data/services.ts`. Cada servicio tiene:
`slug`, `name`, `shortDesc`, `description`, `heroImage`, `fromPrice`
(opcional) y `features` (lista). El `slug` determina la URL
`/servicios/[slug]` — cambiarlo requiere actualizar cualquier enlace
interno que lo referencie (o dejar que Next.js devuelva 404 en el
antiguo, considerar una redirección si el sitio ya está indexado).

## Proyectos de portfolio

Editar `src/modules/content/data/portfolio.ts`. Cada proyecto sigue la
estructura pedida en el encargo: introducción (`summary`), reto
(`challenge`), concepto (`concept`), intervención (`intervention`),
materiales, distribución, iluminación, sostenibilidad, galería
(`images`), datos del proyecto (superficie, duración, tipo de servicio) y
`resultStat` opcional para cifras destacadas. `featured: true` determina
si aparece en la selección de la home.

## Artículos del journal

Editar `src/modules/content/data/articles.ts`. Cada artículo tiene
`sections` (array de `{ heading, body: string[] }`, se renderiza como
índice + contenido) y `faqs` (preguntas frecuentes propias del artículo,
con datos estructurados FAQPage). `relatedSlugs` debe apuntar a slugs de
artículos existentes (hay una prueba unitaria que lo verifica:
`tests/unit/content.test.ts`).

## Equipo, valores, proceso, sedes

Editar `src/lib/business.ts`: `team`, `values`, `differentiators`,
`processSteps`, `consultationTypes` y el objeto `business` (contacto,
horario, sedes, zonas de trabajo).

## Traducciones (i18n)

- El idioma principal es castellano (`messages/es.json`).
- La interfaz completa (navegación, pie de página, botones, formularios,
  estados, banner de cookies) está traducida a catalán (`ca.json`) e
  inglés (`en.json`).
- Las páginas de **inicio** y **contacto** están además completamente
  traducidas (namespaces `home` y `contact` en cada archivo de mensajes).
- El resto de páginas de contenido largo (servicios, proyectos,
  proceso, journal, FAQ, legales) se sirven en castellano
  independientemente del idioma seleccionado, porque su contenido vive en
  los módulos de datos de `src/modules/content/data/` en lugar de en los
  archivos de mensajes. La arquitectura (`next-intl`, rutas `/ca` y
  `/en`, selector de idioma) está lista para traducir también este
  contenido: bastaría con
  1) mover los textos a `messages/{locale}.json` o añadir un campo por
     idioma a cada entrada de datos, y
  2) leer el campo correspondiente al `locale` activo en cada página
     (server component) con `getLocale()` de `next-intl/server`.
  No se ha hecho para las 8 fichas de proyecto + 10 artículos por el
  volumen de texto que implica traducir profesionalmente ese contenido.

Para añadir textos de interfaz nuevos: añadir la misma clave en los tres
archivos (`es.json`, `ca.json`, `en.json`) dentro del namespace que
corresponda, y consumirla con `useTranslations("namespace")` (componentes
cliente) o `getTranslations("namespace")` (componentes servidor).

## Imágenes

Todas las imágenes son URLs remotas de Unsplash (uso permitido como
contenido de demostración), centralizadas dentro de cada archivo de datos
— nunca repetidas entre proyectos/artículos distintos. Para sustituirlas
por fotografía real:

1. Coloca los archivos en `public/images/...` (crea la carpeta si no
   existe) o súbelos a tu propio CDN/almacenamiento de objetos.
2. Sustituye el valor de la propiedad `heroImage` / `images[].url` /
   `coverImage` correspondiente por la nueva ruta o URL.
3. Actualiza también el texto alternativo (`alt`) para que describa la
   imagen real.
4. Si usas rutas locales bajo `public/`, no hace falta tocar
   `next.config.mjs`; si usas un dominio remoto nuevo, añádelo a
   `images.remotePatterns` en `next.config.mjs`.

## Contenido gestionable desde el panel de administración

`/admin/contenido` permite gestionar **preguntas frecuentes** y
**testimonios** directamente contra la base de datos (crear y eliminar),
con persistencia real en PostgreSQL. Los servicios, proyectos de portfolio,
equipo y artículos también existen como registros en base de datos
(poblados por el seed, editables vía Prisma Studio), pero **las páginas
públicas de este contenido se generan a partir de los archivos de datos
descritos arriba, no de esas tablas** — ver el aviso visible en la propia
página `/admin/contenido` para más detalle. Editar el contenido público
real siempre se hace en los archivos de `src/modules/content/data/`.

## SEO

Cada página pública define su propio `metadata` (o `generateMetadata`
para rutas dinámicas) con `title` y `description` específicos — no hay
metadatos genéricos compartidos entre páginas. El `sitemap.xml` y
`robots.txt` se generan automáticamente (`src/app/sitemap.ts`,
`src/app/robots.ts`) a partir de las rutas y del contenido dinámico
(proyectos y artículos).
