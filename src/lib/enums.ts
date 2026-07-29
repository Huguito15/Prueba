/**
 * SQLite no soporta enums nativos en Prisma, así que los estados se
 * modelan como `String` en el esquema y se tipan/validan aquí en el
 * dominio de aplicación. Migrar a PostgreSQL permitiría convertir estos
 * arrays en `enum` nativos de Prisma sin tocar el resto del código.
 */

export const USER_ROLES = ["ADMIN", "MANAGER", "CLIENT"] as const;
export type UserRole = (typeof USER_ROLES)[number];

export const PROJECT_STATUSES = [
  "PLANNING",
  "IN_PROGRESS",
  "ON_HOLD",
  "COMPLETED",
] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export const PHASE_STATUSES = ["PENDING", "IN_PROGRESS", "COMPLETED"] as const;
export type PhaseStatus = (typeof PHASE_STATUSES)[number];

export const APPROVAL_STATUSES = ["PENDING", "APPROVED", "REJECTED"] as const;
export type ApprovalStatus = (typeof APPROVAL_STATUSES)[number];

export const INVOICE_STATUSES = ["PENDING", "PAID", "OVERDUE"] as const;
export type InvoiceStatus = (typeof INVOICE_STATUSES)[number];

export const LEAD_STATUSES = [
  "NUEVO",
  "CONTACTADO",
  "CUALIFICADO",
  "REUNION_PROGRAMADA",
  "PROPUESTA_ENVIADA",
  "GANADO",
  "PERDIDO",
  "ARCHIVADO",
] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const LEAD_STATUS_LABELS: Record<LeadStatus, string> = {
  NUEVO: "Nuevo",
  CONTACTADO: "Contactado",
  CUALIFICADO: "Cualificado",
  REUNION_PROGRAMADA: "Reunión programada",
  PROPUESTA_ENVIADA: "Propuesta enviada",
  GANADO: "Ganado",
  PERDIDO: "Perdido",
  ARCHIVADO: "Archivado",
};

export const APPOINTMENT_STATUSES = [
  "PENDING_PAYMENT",
  "CONFIRMED",
  "CANCELLED",
  "RESCHEDULED",
  "COMPLETED",
] as const;
export type AppointmentStatus = (typeof APPOINTMENT_STATUSES)[number];

export const PAYMENT_STATUSES = ["DEMO", "PAID", "FAILED", "REFUNDED"] as const;
export type PaymentStatus = (typeof PAYMENT_STATUSES)[number];

export const ARTICLE_STATUSES = ["DRAFT", "PUBLISHED"] as const;
export type ArticleStatus = (typeof ARTICLE_STATUSES)[number];
