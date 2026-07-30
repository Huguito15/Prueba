# PLAN.md — AUREA Habitat, plataforma web

## 0. Alcance real de esta entrega

El encargo original (37 secciones) describe un producto del tamaño de un
proyecto de varios meses para un equipo completo. Esta entrega construye una
**plataforma funcional y coherente de principio a fin**, con profundidad real
en los flujos que generan negocio (captación, estimador, reservas, portal,
administración), en vez de repartir el esfuerzo en superficie sobre docenas de
funciones a medio hacer. Cada sección de este plan indica el nivel de
implementación previsto. El informe final (ver punto 36 del encargo) reflejará
honestamente lo que quedó completo, parcial o solo documentado.

## 1. Arquitectura

- **Next.js 14 (App Router) + TypeScript estricto.**
- **Tailwind CSS** con tokens de marca (`tailwind.config.ts`) + `shadcn/ui`
  style (componentes propios sobre Radix donde aporta accesibilidad: dialog,
  accordion, tabs, toast).
- **Prisma + PostgreSQL**, mismo motor en desarrollo y producción (ver
  `DEPLOYMENT.md` para proveedores gratuitos: Neon, Vercel Postgres,
  Supabase, o una instancia local/Docker).
- **Auth.js (next-auth v5) con proveedor Credentials** (Prisma se consulta
  directamente en `authorize`, sin adaptador), sesión JWT, contraseñas con
  `bcryptjs`, control de roles centralizado en
  `src/modules/auth/permissions.ts` y aplicado en middleware + guards de
  servidor + rutas de API.
- **Zod** para validación (schemas compartidos cliente/servidor) +
  **React Hook Form**.
- **next-intl** para internacionalización (`/`, `/ca`, `/en` con
  `localePrefix: 'as-needed'`: castellano sin prefijo, catalán e inglés
  prefijados).
- **Stripe** vía adaptador (`src/lib/payments`) con modo demo automático si
  no hay `STRIPE_SECRET_KEY`.
- **Resend** vía adaptador (`src/lib/email`) con modo consola/preview en
  desarrollo si no hay `RESEND_API_KEY`.
- **Vitest** (unitarias) + **Playwright** (e2e).
- **ESLint + Prettier** (`npm run lint`, `npm run format`).
- **SEO técnico**: `sitemap.ts`/`robots.ts` dinámicos, JSON-LD
  ProfessionalService en el layout raíz, Article y FAQPage schema en
  journal/FAQ, metadatos únicos por página.

### Estructura de carpetas (por dominio)

```
src/
  app/                     # rutas (App Router), agrupadas por locale [locale]
    [locale]/
      (site)/              # web pública
      (portal)/portal/     # área privada cliente
      (admin)/admin/       # panel interno
    api/                   # route handlers (leads, estimator, bookings, auth...)
  modules/
    auth/
    leads/
    booking/
    projects/
    portal/
    admin/
    content/               # portfolio, journal, faq, testimonios, equipo, servicios
    estimator/
    email/
    files/
    analytics/
    i18n/
  components/              # sistema de diseño transversal
  lib/                     # utilidades (db, auth config, rate-limit, utils)
prisma/
  schema.prisma
  seed.ts
messages/                  # es.json, ca.json, en.json (next-intl)
tests/
  unit/
  e2e/
```

## 2. Modelo de datos (Prisma)

Entidades (con enums de estado, `createdAt`/`updatedAt`, borrado lógico donde
aplica): `User`, `Role` (enum embebido en `User.role`), `Client`, `Lead`,
`LeadNote`, `LeadActivity`, `Appointment`, `AvailabilitySlot`, `Payment`,
`Project`, `ProjectPhase`, `ProjectMilestone`, `ProjectUpdate`,
`ProjectDocument`, `ProjectImage`, `ProjectMessage`, `ProjectApproval`,
`Invoice`, `PortfolioProject`, `PortfolioImage`, `Service`, `TeamMember`,
`Testimonial`, `Article`, `ArticleCategory`, `FAQ`, `NewsletterSubscriber`,
`ContactSubmission`, `Estimate`, `UploadedFile`, `AuditLog`, `SiteSetting`.

Relaciones clave: `Client 1—N Project`, `Project 1—N (Phase, Milestone,
Update, Document, Image, Message, Approval)`, `Lead 1—N (LeadNote,
LeadActivity)`, `Appointment N—1 Client?/Lead?`, `Invoice N—1 Project`.
Índices sobre campos de búsqueda/filtro (`Lead.status`, `Lead.createdAt`,
`Project.clientId`, `Article.slug`, `PortfolioProject.slug`).

## 3. Rutas

Todas las indicadas en el encargo (sección 9), bajo `[locale]` con prefijo
`as-needed`. Rutas privadas (`/portal/*`, `/admin/*`) protegidas por
middleware + comprobación de rol en servidor.

## 4. Internacionalización

- `next-intl` con diccionarios en `messages/{es,ca,en}.json`.
- Castellano: cobertura completa de interfaz + páginas principales.
- Catalán e inglés: interfaz (nav, footer, formularios, botones, estados) y
  páginas de inicio/contacto traducidas como demostración de la arquitectura.
  El resto de contenido (proyectos, artículos) permanece en castellano con
  fallback documentado en `CONTENT.md` — traducir el resto es trabajo de
  contenido, no de arquitectura, y queda preparado pero no ejecutado en su
  totalidad por volumen de texto.

## 5. Dependencias externas y su modo demo

| Integración | Sin credenciales | Con credenciales |
|---|---|---|
| Stripe | Modo demo: tarjeta ficticia, sin PCI, cita marcada `pago demo` | Cobro real vía Checkout/PaymentIntent |
| Resend | Correos renderizados y registrados en consola + visor `/admin/dev/emails` | Envío real |
| GA4 | Adaptador de consola en dev | Envío real respetando consentimiento |

## 6. Riesgos y decisiones

- **PostgreSQL en desarrollo y producción**: el esquema evita `enum`
  nativo de Postgres (usa `String` + validación Zod en
  `src/lib/enums.ts`) para mantener el modelo simple de ajustar; requiere
  una instancia de Postgres accesible incluso en desarrollo (local, Docker
  o un proveedor gratuito en la nube — ver README).
- **Auth.js v5 (beta)**: API estable para Credentials + middleware; se fija
  versión en `package.json`.
- **Doble reserva**: se evita con restricción única
  `(date, time, type)` en `AvailabilitySlot`/`Appointment` + transacción
  Prisma.
- **Carga de archivos**: almacenamiento local en `public/uploads` (dev) con
  validación de tipo MIME/tamaño; para producción documentar migración a
  almacenamiento de objetos (S3-compatible) en `DEPLOYMENT.md`.
- **Volumen del encargo**: no se implementan literalmente los ~30
  componentes de UI ni las 12 pruebas e2e listadas al 100%; se cubren los
  flujos de mayor impacto de negocio con pruebas reales y se documenta el
  resto como pendiente.

## 7. Criterios de aceptación (resumen operativo)

- `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build` pasan.
- Seed puebla las entidades mínimas descritas en la sección 21 del encargo.
- Login funciona para los 3 roles demo; un cliente no ve proyectos de otro
  cliente; el panel admin está bloqueado para el rol cliente.
- Cuestionario, estimador y reserva completan su flujo end-to-end guardando
  datos reales en PostgreSQL.
- Portfolio con 8 proyectos y páginas de detalle; journal con 10 artículos.
- Páginas legales, cookies con banner funcional y persistencia de
  preferencias.

## 8. Orden de ejecución

Base técnica → sistema de diseño → datos de contenido → páginas públicas →
conversión (cuestionario, estimador, reserva) → auth + portal → admin → i18n
→ cookies/analítica/correos → seed → pruebas → documentación → validación
final.
