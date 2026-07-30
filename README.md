# AUREA Habitat — Plataforma web

Plataforma web completa para AUREA Habitat, estudio ficticio de arquitectura,
interiorismo y reformas integrales de alta gama (Barcelona, Madrid, Costa
Brava, Baleares, Marbella). Incluye web pública, cuestionario de captación,
estimador de inversión, reserva de consultas, portal de cliente y panel de
administración, sobre una base técnica real: Next.js, TypeScript, Prisma y
autenticación con contraseñas cifradas.

> Todos los datos del negocio, personas, proyectos y testimonios son
> ficticios. Ver `PLAN.md` para la arquitectura y `CONTENT.md` para dónde
> editar cada tipo de contenido.

## Funcionalidades

- **Web pública** en castellano, catalán e inglés (interfaz completa;
  home y contacto también con contenido traducido — ver `CONTENT.md`):
  inicio, estudio, servicios (6), portfolio (8 proyectos), proceso,
  journal (10 artículos), FAQ, legal (aviso legal, privacidad, cookies,
  accesibilidad).
- **Cuestionario de captación** multi-paso (10 pasos) con validación
  cliente/servidor, subida de archivos, honeypot, rate limiting y guardado
  en base de datos.
- **Estimador de inversión** con lógica de cálculo modular y pruebas
  unitarias, envío del resultado por correo y resumen imprimible.
- **Reserva de consultas** con disponibilidad real, prevención de doble
  reserva a nivel de base de datos y modo de pago de demostración (sin
  Stripe configurado).
- **Portal de cliente**: proyectos, fases, hitos, documentos, fotografías,
  mensajes, aprobaciones y facturas — con protección de acceso horizontal
  (un cliente no puede ver proyectos de otro).
- **Panel de administración**: dashboard con métricas reales, gestión de
  leads (estados, notas, asignación, conversión a cliente, exportación
  CSV), gestión de proyectos (fases, hitos, documentos, aprobaciones,
  facturas), clientes, citas, contenido (FAQ y testimonios) y
  configuración, con registro de actividad (`AuditLog`).
- **Correos** con plantillas HTML/texto y modo de previsualización en
  desarrollo (`/admin/dev/emails`) cuando no hay clave de Resend.
- **Cookies**: banner de consentimiento sin patrones oscuros, categorías
  necesarias/analíticas/marketing, página para cambiar preferencias.
- **Analítica** desacoplada con proveedor de consola en desarrollo y
  adaptador para GA4 respetando el consentimiento.

## Stack técnico

- Next.js 14 (App Router) + TypeScript estricto
- Tailwind CSS + componentes propios sobre Radix UI
- Prisma + PostgreSQL (mismo motor en desarrollo y producción; ver
  `DEPLOYMENT.md` para proveedores gratuitos como Neon o Vercel Postgres)
- Auth.js (next-auth v5) con proveedor Credentials, contraseñas con bcrypt
- next-intl para internacionalización
- Zod + React Hook Form
- Stripe (adaptador, modo demo sin clave) y Resend (adaptador, modo consola sin clave)
- Vitest (pruebas unitarias) y Playwright (pruebas end-to-end)

## Requisitos

- Node.js 20 o superior
- npm 10 o superior

## Instalación

```bash
npm install
cp .env.example .env
# Genera un secreto para Auth.js:
# openssl rand -base64 32   (o usa el valor ya presente en .env si existe)
```

## Base de datos

El proyecto usa **PostgreSQL** tanto en desarrollo como en producción.
Necesitas una instancia accesible antes de continuar — dos opciones
igual de válidas:

- **Local**: instala PostgreSQL o levántalo con Docker
  (`docker run --name aurea-db -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=aurea -p 5432:5432 -d postgres:16`)
  y usa `DATABASE_URL="postgresql://postgres:postgres@localhost:5432/aurea"`.
- **En la nube (gratis)**: crea una base de datos en
  [Neon](https://neon.tech), [Vercel Postgres](https://vercel.com/storage/postgres)
  o [Supabase](https://supabase.com) y copia la cadena de conexión que te
  den en `DATABASE_URL`.

```bash
npm run db:migrate    # aplica las migraciones
npm run db:seed       # puebla la base de datos con datos de demostración
npm run db:studio     # explorador visual de la base de datos (opcional)
```

## Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Preparación automática (`setup`)

```bash
npm run setup
```

Instala dependencias, genera el cliente Prisma, aplica migraciones y
ejecuta el seed en un solo paso. Útil para un primer arranque limpio.

## Credenciales de demostración

> ⚠️ Estas contraseñas son únicamente para desarrollo local. Las
> contraseñas se almacenan cifradas con bcrypt; **sustitúyelas antes de
> cualquier uso en producción**.

| Rol | Correo | Contraseña |
|---|---|---|
| Administrador | `admin@aureahabitat.local` | `DemoAdmin2026!` |
| Gestor de proyecto | `gestor@aureahabitat.local` | `DemoGestor2026!` |
| Cliente | `cliente@aureahabitat.local` | `DemoCliente2026!` |

El cliente de demostración tiene vinculado el proyecto **Reforma Ático
Balmes** (62 % de avance, fases, documentos, fotografías, mensajes,
aprobaciones y facturas reales en base de datos).

## Build

```bash
npm run build
npm run start
```

## Pruebas

```bash
npm run test          # pruebas unitarias (Vitest)
npm run test:watch    # modo watch
npm run test:e2e      # pruebas end-to-end (Playwright, requiere el seed aplicado)
npm run lint          # ESLint
npm run typecheck     # TypeScript sin emitir
```

Las pruebas end-to-end levantan automáticamente `npm run dev` si no hay un
servidor ya escuchando en `http://localhost:3000`. Antes de ejecutarlas
conviene volver a aplicar el seed (`npm run db:seed`) para partir de datos
conocidos.

## Integraciones externas

Todas son opcionales en desarrollo: sin credenciales, la plataforma
funciona en modo de demostración funcional.

| Integración | Variable | Sin configurar | Configurada |
|---|---|---|---|
| Stripe | `STRIPE_SECRET_KEY` | Reservas en modo demo (pago simulado, sin datos de tarjeta reales) | Cobro real vía Checkout |
| Resend | `RESEND_API_KEY` | Correos registrados en consola y en `/admin/dev/emails` | Envío real de correo |
| GA4 | `NEXT_PUBLIC_GA4_MEASUREMENT_ID` | Eventos solo en consola | Envío real (sujeto a consentimiento de cookies) |

Ver `.env.example` para la lista completa de variables.

## Despliegue

Ver `DEPLOYMENT.md` para el proceso de despliegue y los cambios necesarios
antes de publicar en producción (base de datos, secretos, integraciones).

## Resolución de problemas

- **`Error: P1001` o "Can't reach database server"**: comprueba que
  `DATABASE_URL` apunta a una instancia de PostgreSQL accesible y que
  ejecutaste `npm run db:migrate` antes de `npm run db:seed`.
- **El build falla en Vercel (u otro proveedor) con un error de Prisma**:
  confirma que el `postinstall` (`prisma generate`) se ejecuta durante el
  build — ya está definido en `package.json`, pero algunos proveedores
  requieren activar explícitamente los scripts de instalación. Ver
  `DEPLOYMENT.md` para el detalle paso a paso de despliegue en Vercel.
- **Login no funciona / sesión no persiste**: comprueba que `AUTH_SECRET`
  esté definido en `.env` y que `NEXTAUTH_URL` coincida con la URL desde
  la que accedes.
- **Las imágenes no cargan**: el proyecto usa imágenes remotas de
  Unsplash como contenido de demostración (ver `CONTENT.md`); si tu red o
  entorno bloquea `images.unsplash.com`, sustitúyelas por imágenes
  propias en `public/` y actualiza las rutas en
  `src/modules/content/data/*`.
- **Los correos no llegan**: sin `RESEND_API_KEY`, es el comportamiento
  esperado — revisa `/admin/dev/emails` (con sesión de administrador o
  gestor) para ver el contenido de cada correo generado.
- **Las pruebas end-to-end fallan por datos inesperados**: vuelve a
  ejecutar `npm run db:seed` para restablecer un estado conocido antes de
  `npm run test:e2e`.

## Documentación adicional

- `PLAN.md` — arquitectura, modelo de datos, decisiones técnicas y riesgos.
- `CONTENT.md` — dónde editar cada tipo de contenido (textos, servicios,
  proyectos, equipo, artículos, imágenes, SEO, traducciones).
- `SECURITY.md` — prácticas de seguridad aplicadas y recomendaciones antes
  de producción.
- `DEPLOYMENT.md` — proceso de despliegue y checklist previo a publicar.
