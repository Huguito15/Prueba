# SECURITY.md — AUREA Habitat

Este documento describe las prácticas de seguridad implementadas en el
proyecto y lo que debe revisarse antes de considerar el sistema listo
para producción. Es una plataforma de demostración: trátese como punto de
partida, no como una auditoría de seguridad completa.

## 1. Autenticación y contraseñas

- Auth.js (next-auth v5) con proveedor Credentials.
- Contraseñas cifradas con `bcryptjs` (coste 12) — nunca en texto plano.
- Sesión basada en JWT con expiración de 8 horas (`session.maxAge`).
- Recuperación de contraseña mediante token de un solo uso
  (`PasswordResetToken`) con expiración de 1 hora, invalidado tras su uso,
  y la API nunca revela si un correo existe o no en el sistema.
- El middleware (`src/middleware.ts`) usa una configuración de Auth.js
  reducida y compatible con Edge Runtime (`src/lib/auth.config.ts`), sin
  Prisma ni bcrypt, para no exponer dependencias Node en el edge.

**Antes de producción:**
- Añadir bloqueo temporal de cuenta tras varios intentos fallidos de login
  (actualmente solo hay rate limiting genérico por IP, no por cuenta).
- Considerar autenticación de dos factores para roles administrativos.
- Rotar `AUTH_SECRET` y no reutilizar el valor de ejemplo del repositorio.

## 2. Control de acceso y permisos

- Roles: `ADMIN`, `MANAGER`, `CLIENT`, centralizados en
  `src/modules/auth/permissions.ts` (funciones puras, con pruebas
  unitarias en `tests/unit/permissions.test.ts`).
- Doble barrera: el middleware protege `/portal/*` y `/admin/*` a nivel de
  ruta, y cada página/API vuelve a comprobar la sesión y el rol
  (`requireStaffSession`, `requireStaffApi`, `requireAdminApi`).
- **Protección de acceso horizontal**: un cliente solo puede ver/aprobar
  sus propios proyectos (`canViewProject`, `canApproveProjectDecision`),
  verificado tanto en las páginas del portal como en las rutas de API que
  modifican datos (mensajes, aprobaciones).
- Los clientes no pueden acceder al panel de administración; los intentos
  se redirigen silenciosamente al portal.

**Antes de producción:**
- Auditar cada nueva ruta de API que se añada para confirmar que aplica
  el guard correspondiente (`requireStaffApi`/`requireAdminApi`) — no hay
  un mecanismo automático que lo fuerce a nivel de framework.

## 3. Validación de entradas

- Todos los formularios públicos validan en cliente (Zod + React Hook
  Form) **y** en servidor (los mismos esquemas Zod se reutilizan en las
  rutas de API), de modo que un cliente que omita el JavaScript o
  manipule las peticiones no puede saltarse la validación.
- Los esquemas usan `z.enum` sobre listas cerradas de valores para
  campos de selección, evitando inyección de valores arbitrarios.

## 4. Formularios públicos: spam y abuso

- **Rate limiting** en memoria de proceso (`src/lib/rate-limit.ts`) sobre
  los endpoints públicos que escriben en base de datos o envían correo
  (`/api/leads`, `/api/bookings`, `/api/contact`, `/api/newsletter`,
  `/api/estimates`, `/api/uploads`).
- **Honeypot** (`website`) en el cuestionario de captación y en el
  formulario de contacto: un envío con ese campo relleno se descarta
  silenciosamente sin registrar error, como corresponde a un bot.

**Limitación conocida:** el rate limiting es en memoria de proceso, válido
para una única instancia. En un despliegue con varias instancias o
serverless sin estado compartido, debe sustituirse por un almacén
distribuido (Redis, Upstash Ratelimit, etc.).

## 5. Archivos subidos

- Validación de tipo MIME contra una lista blanca
  (`image/jpeg`, `image/png`, `image/webp`, `application/pdf`) y de
  tamaño máximo (15 MB) en servidor, no solo en cliente.
- Nombres de archivo generados de forma segura con `crypto.randomUUID()`
  (`src/lib/files.ts`), ignorando por completo el nombre original para
  evitar path traversal o caracteres peligrosos.
- Los archivos se almacenan en `public/uploads`, fuera de cualquier ruta
  ejecutable del servidor.

**Antes de producción:** migrar el almacenamiento a un servicio de
objetos (S3, R2, GCS) con URLs firmadas, en lugar de disco local —
necesario en cualquier entorno con más de una instancia o sin disco
persistente.

## 6. Enlaces sensibles y acciones sin autenticación

- La gestión de citas (cancelar/reprogramar) usa un token opaco de 24
  bytes generado con `crypto.randomBytes` (`Appointment.manageToken`), no
  el identificador numérico de la cita, para que el enlace no sea
  adivinable.
- Los tokens de restablecimiento de contraseña siguen el mismo patrón.

## 7. Cabeceras y cookies

- Las cookies de sesión de Auth.js son `HttpOnly` y `SameSite=Lax` por
  configuración por defecto de la librería.
- El banner de cookies bloquea el envío de eventos de analítica hasta
  que el usuario da su consentimiento explícito (`readConsent().analytics`).

**Antes de producción:** añadir cabeceras de seguridad HTTP explícitas
(`Content-Security-Policy`, `X-Frame-Options`, `Referrer-Policy`,
`Strict-Transport-Security`) a nivel de `next.config.mjs` o del proxy/CDN
que sirva la aplicación; no están configuradas en este proyecto de
demostración.

## 8. Errores y trazas

- Las rutas de API devuelven mensajes de error genéricos y en castellano
  al cliente; no se exponen mensajes de excepción ni stack traces.
- Prisma solo registra `error`/`warn` en desarrollo
  (`src/lib/db.ts`), evitando volcar consultas SQL completas en producción.

## 9. Registro de actividad

- `AuditLog` registra acciones administrativas relevantes (cambios de
  estado de lead, conversión a cliente, actualización de proyecto), con
  el actor, la entidad y un detalle. Consultable desde
  `/admin/configuracion`.

**Antes de producción:** ampliar la cobertura de auditoría a
eliminaciones y cambios de rol, y exportar los logs a un sistema externo
si se requiere retención a largo plazo o cumplimiento normativo.

## 10. Dependencias e integraciones

- Stripe y Resend se integran mediante adaptadores
  (`src/modules/payments`, `src/modules/email`) que aíslan el resto del
  código de la librería concreta, facilitando auditorías o sustituciones.
- Ninguna clave ni secreto está hardcodeado en el repositorio; todas las
  credenciales se leen de variables de entorno (`.env`, nunca comprometido
  en el control de versiones).

## 11. Resumen — checklist antes de producción

- [ ] Sustituir todas las contraseñas y secretos de demostración.
- [ ] Crear la base de datos PostgreSQL de producción y ejecutar
      `npx prisma migrate deploy` contra ella (ver `DEPLOYMENT.md`).
- [ ] Migrar almacenamiento de archivos a un servicio de objetos.
- [ ] Sustituir el rate limiting en memoria por uno distribuido si hay
      más de una instancia.
- [ ] Añadir cabeceras de seguridad HTTP.
- [ ] Añadir bloqueo de cuenta tras intentos fallidos de login.
- [ ] Revisar y hacer válidos legalmente los textos de `/aviso-legal`,
      `/privacidad`, `/cookies` y `/accesibilidad` con un profesional del
      derecho (son plantillas de demostración).
- [ ] Configurar Stripe y Resend con claves reales y probar el flujo
      completo antes de anunciar el pago o el envío real de correos.
