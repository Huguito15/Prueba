# DEPLOYMENT.md — Despliegue de AUREA Habitat

Esta guía describe cómo desplegar la plataforma y qué debe cambiarse
respecto a la configuración de desarrollo antes de publicarla con datos
reales.

## 1. Requisitos de la plataforma de destino

- Node.js 20+.
- Base de datos PostgreSQL (recomendado) accesible desde el entorno de
  despliegue.
- Almacenamiento persistente o servicio de objetos para archivos subidos
  (ver punto 4).
- Variables de entorno gestionadas de forma segura (nunca en el
  repositorio).

## 2. Migrar de SQLite a PostgreSQL

El proyecto usa SQLite en desarrollo por simplicidad (cero configuración
local). Para producción:

1. Cambia el datasource en `prisma/schema.prisma`:

   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```

2. Actualiza `DATABASE_URL` en el entorno de producción con la cadena de
   conexión de PostgreSQL (por ejemplo, de Neon, Supabase, RDS o Railway).
3. Genera una migración limpia para Postgres y aplícala:

   ```bash
   npx prisma migrate dev --name init_postgres
   npx prisma migrate deploy
   ```

4. Vuelve a ejecutar `npm run db:seed` si quieres partir con datos de
   demostración también en el nuevo entorno (recomendable solo en
   staging, no en producción real con clientes reales).

El esquema evita deliberadamente construcciones específicas de Postgres
(los "enum" se modelan como `String`, ver `src/lib/enums.ts`), por lo que
este cambio de datasource no debería requerir tocar el resto del código.

## 3. Variables de entorno en producción

Copia `.env.example` como referencia y define, como mínimo:

- `DATABASE_URL` — cadena de conexión de PostgreSQL.
- `AUTH_SECRET` — genera uno nuevo con `openssl rand -base64 32`. **Nunca
  reutilices el valor de desarrollo.**
- `NEXTAUTH_URL` — la URL pública real del sitio (`https://...`).
- `NEXT_PUBLIC_SITE_URL` — igual que la anterior, usada para metadatos y
  sitemap.
- `STRIPE_SECRET_KEY` / `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` /
  `STRIPE_WEBHOOK_SECRET` — si se quiere cobro real en la reserva de
  consultas. Sin ellas, el sistema sigue funcionando en modo demo.
- `RESEND_API_KEY` / `EMAIL_FROM` — para envío real de correo. Sin ellas,
  los correos se registran en consola/`/admin/dev/emails` únicamente.
- `NEXT_PUBLIC_GA4_MEASUREMENT_ID` — si se quiere analítica real (sujeta
  a consentimiento de cookies).
- `RATE_LIMIT_MAX` / `RATE_LIMIT_WINDOW_MS` — ajustar según el tráfico
  esperado.

## 4. Almacenamiento de archivos

En desarrollo, los archivos subidos (documentos del cuestionario,
documentos e imágenes de proyecto) se guardan en `public/uploads`. Esto
**no es apto para producción** en plataformas serverless o con más de una
instancia, porque el disco no es persistente ni compartido entre
instancias.

Antes de producción:

1. Sustituye la escritura a disco en `src/app/api/uploads/route.ts` (y en
   los puntos equivalentes del panel de administración) por una subida a
   un servicio de objetos compatible con S3 (AWS S3, Cloudflare R2, etc.).
2. Guarda en `UploadedFile.url` / `ProjectDocument.fileUrl` la URL
   (firmada o pública, según la sensibilidad del archivo) del objeto
   almacenado, en lugar de una ruta local.
3. Si los documentos son sensibles, usa URLs firmadas con expiración en
   lugar de URLs públicas permanentes.

## 5. Despliegue en Vercel (o plataforma equivalente)

1. Conecta el repositorio.
2. Configura las variables de entorno del punto 3 en el panel de la
   plataforma.
3. Comando de build: `npm run build` (por defecto).
4. Ejecuta las migraciones contra la base de datos de producción como
   paso de despliegue (`npx prisma migrate deploy`), no `migrate dev`.
5. Si despliegas en una plataforma serverless, recuerda que el rate
   limiting en memoria (`src/lib/rate-limit.ts`) no se comparte entre
   invocaciones frías — sustitúyelo por un almacén distribuido si el
   tráfico lo justifica (ver `SECURITY.md`).

## 6. Webhooks de Stripe (si se activa el pago real)

Si configuras `STRIPE_SECRET_KEY`, crea además un endpoint de webhook
(no incluido en esta demostración) que escuche `checkout.session.completed`
y marque el `Payment` correspondiente como `PAID` y la `Appointment` como
`CONFIRMED`. El adaptador (`src/modules/payments/adapter.ts`) ya expone
`createCheckoutSession`, preparado para ese flujo; falta conectar el
webhook y actualizar `src/app/api/bookings/route.ts` para no confirmar
la cita inmediatamente cuando Stripe está configurado (actualmente, en
modo demo, la cita se confirma al instante porque no hay pasarela real).

## 7. Checklist antes de publicar

- [ ] Base de datos migrada a PostgreSQL y accesible desde producción.
- [ ] Todas las contraseñas y secretos de demostración sustituidos.
- [ ] Almacenamiento de archivos migrado a un servicio de objetos.
- [ ] Textos legales (`/aviso-legal`, `/privacidad`, `/cookies`,
      `/accesibilidad`) revisados por un profesional del derecho.
- [ ] Imágenes de demostración (Unsplash) sustituidas por fotografía real
      del negocio, si procede (ver `CONTENT.md`).
- [ ] Dominio propio y `NEXT_PUBLIC_SITE_URL`/`NEXTAUTH_URL` actualizados.
- [ ] `npm run lint`, `npm run typecheck`, `npm run test` y `npm run build`
      pasan sin errores en el commit que se va a desplegar.
- [ ] Cabeceras de seguridad HTTP configuradas (ver `SECURITY.md`).
- [ ] Copia de seguridad de la base de datos configurada.
