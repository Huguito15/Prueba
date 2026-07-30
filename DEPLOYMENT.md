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

## 2. Base de datos PostgreSQL

El esquema (`prisma/schema.prisma`) ya usa `provider = "postgresql"` —
desarrollo y producción comparten el mismo motor, así que no hay ninguna
migración de proveedor pendiente. Solo necesitas una instancia real:

1. Crea una base de datos PostgreSQL. Opciones gratuitas habituales:
   [Neon](https://neon.tech), [Vercel Postgres](https://vercel.com/storage/postgres)
   o [Supabase](https://supabase.com). Copia la cadena de conexión que te
   proporcionen (formato `postgresql://usuario:contraseña@host:puerto/base`).
2. Define esa cadena como `DATABASE_URL` en las variables de entorno del
   proveedor de despliegue (nunca en el repositorio).
3. Aplica las migraciones ya versionadas del repositorio contra esa base
   de datos (esto NO regenera migraciones, solo las ejecuta):

   ```bash
   npx prisma migrate deploy
   ```

4. Si quieres partir con datos de demostración también en ese entorno
   (recomendable solo en staging, nunca en producción con clientes
   reales), ejecuta `npm run db:seed` apuntando a esa misma `DATABASE_URL`.

El esquema evita deliberadamente los `enum` nativos de Postgres (se
modelan como `String`, ver `src/lib/enums.ts`), por simplicidad de
mantenimiento.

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

## 5. Despliegue paso a paso en Vercel

1. **Crea la base de datos primero.** En [Neon](https://neon.tech) (o
   Vercel Postgres/Supabase): crea un proyecto nuevo y copia la cadena de
   conexión (`postgresql://...`).
2. **Importa el repositorio en Vercel** (New Project → selecciona este
   repositorio de GitHub). Framework detectado: Next.js.
3. **Configura las variables de entorno** en *Project Settings →
   Environment Variables* antes del primer deploy (o el build fallará al
   no encontrar `DATABASE_URL`/`AUTH_SECRET`):
   - `DATABASE_URL` — la cadena de conexión del paso 1.
   - `AUTH_SECRET` — genera uno nuevo, distinto al de desarrollo:
     `openssl rand -base64 32`.
   - `NEXTAUTH_URL` y `NEXT_PUBLIC_SITE_URL` — la URL que Vercel te asigna
     (o tu dominio propio), por ejemplo `https://tu-proyecto.vercel.app`.
     Si no conoces la URL antes del primer deploy, despliega una vez,
     copia la URL asignada, añade estas dos variables y vuelve a desplegar.
   - El resto (`STRIPE_*`, `RESEND_API_KEY`, `NEXT_PUBLIC_GA4_MEASUREMENT_ID`)
     son opcionales; sin ellas el sitio funciona en modo demo.
4. **Build command**: deja el que detecta Vercel automáticamente
   (`npm run build`, o `next build`). El paso `postinstall` del
   `package.json` ejecuta `prisma generate` automáticamente tras el
   `npm install` de Vercel — no necesitas configurar nada adicional para
   esto.
5. **Aplica las migraciones contra la base de datos de producción** antes
   o justo después del primer deploy (Vercel no lo hace por ti):

   ```bash
   DATABASE_URL="<la misma cadena configurada en Vercel>" npx prisma migrate deploy
   ```

   Ejecútalo desde tu máquina local (con el `.env` apuntando temporalmente
   a esa `DATABASE_URL`) o desde cualquier entorno con acceso a la base de
   datos. Sin este paso, el build de Next.js puede completarse pero las
   páginas que consultan la base de datos fallarán en tiempo de ejecución
   porque las tablas no existirán todavía.
6. (Opcional) Ejecuta `npm run db:seed` contra esa misma `DATABASE_URL`
   si quieres desplegar con los datos de demostración cargados.
7. Redespliega (o espera al deploy automático) y comprueba `/`, `/portal/login`
   y `/admin` en la URL de producción.

**Causas más frecuentes de que el despliegue "no funcione" en Vercel:**
- Falta `DATABASE_URL` (o apunta a SQLite / a una base de datos local
  inaccesible desde internet) → el build o las páginas dinámicas fallan.
- No se ha ejecutado `prisma migrate deploy` contra la base de datos de
  producción → la app arranca pero cualquier consulta a la base de datos
  devuelve error de tabla inexistente.
- Falta `AUTH_SECRET` → el login falla o Auth.js lanza error en producción.
- `NEXTAUTH_URL`/`NEXT_PUBLIC_SITE_URL` no coinciden con la URL real →
  redirecciones de login rotas.

Si el despliegue sigue sin funcionar tras revisar estos puntos, copia el
mensaje de error exacto del log de build o de la página (Vercel →
pestaña *Deployments* → el deploy fallido → *Build Logs* o *Runtime Logs*)
para poder diagnosticarlo con precisión.

Si desplegas en una plataforma serverless, recuerda además que el rate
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

- [ ] Base de datos PostgreSQL de producción creada, con `DATABASE_URL`
      configurada y `npx prisma migrate deploy` ejecutado contra ella.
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
