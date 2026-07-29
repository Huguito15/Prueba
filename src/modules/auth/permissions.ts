import type { UserRole } from "@/lib/enums";

/**
 * Reglas de permisos centralizadas y puras (sin acceso a red ni sesión),
 * para poder probarlas de forma aislada y reutilizarlas tanto en el
 * middleware como en las rutas de API y los guards de servidor.
 */

export function isStaffRole(role: UserRole) {
  return role === "ADMIN" || role === "MANAGER";
}

export function canAccessAdmin(role: UserRole) {
  return isStaffRole(role);
}

export function canManageAllProjects(role: UserRole) {
  return isStaffRole(role);
}

export function canViewProject(
  role: UserRole,
  userClientId: string | null | undefined,
  projectClientId: string
) {
  if (isStaffRole(role)) return true;
  return role === "CLIENT" && userClientId === projectClientId;
}

export function canApproveProjectDecision(
  role: UserRole,
  userClientId: string | null | undefined,
  projectClientId: string
) {
  // Solo el cliente propietario puede aprobar o rechazar una decisión;
  // el equipo interno la propone pero no se autoaprueba a sí mismo.
  return role === "CLIENT" && userClientId === projectClientId;
}

export function canDeleteRecords(role: UserRole) {
  return role === "ADMIN";
}
