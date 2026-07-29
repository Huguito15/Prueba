import { describe, expect, it } from "vitest";
import {
  canAccessAdmin,
  canViewProject,
  canApproveProjectDecision,
  canDeleteRecords,
  isStaffRole,
} from "@/modules/auth/permissions";

describe("permisos por rol", () => {
  it("solo ADMIN y MANAGER se consideran personal interno", () => {
    expect(isStaffRole("ADMIN")).toBe(true);
    expect(isStaffRole("MANAGER")).toBe(true);
    expect(isStaffRole("CLIENT")).toBe(false);
  });

  it("solo el personal interno puede acceder al panel de administración", () => {
    expect(canAccessAdmin("ADMIN")).toBe(true);
    expect(canAccessAdmin("MANAGER")).toBe(true);
    expect(canAccessAdmin("CLIENT")).toBe(false);
  });

  it("un cliente solo puede ver sus propios proyectos (protección de acceso horizontal)", () => {
    expect(canViewProject("CLIENT", "client-a", "client-a")).toBe(true);
    expect(canViewProject("CLIENT", "client-a", "client-b")).toBe(false);
    expect(canViewProject("CLIENT", null, "client-b")).toBe(false);
  });

  it("el personal interno puede ver cualquier proyecto", () => {
    expect(canViewProject("ADMIN", null, "client-b")).toBe(true);
    expect(canViewProject("MANAGER", "client-a", "client-b")).toBe(true);
  });

  it("solo el cliente propietario puede aprobar o rechazar una decisión, nunca el personal interno", () => {
    expect(canApproveProjectDecision("CLIENT", "client-a", "client-a")).toBe(true);
    expect(canApproveProjectDecision("CLIENT", "client-a", "client-b")).toBe(false);
    expect(canApproveProjectDecision("ADMIN", "client-a", "client-a")).toBe(false);
    expect(canApproveProjectDecision("MANAGER", null, "client-a")).toBe(false);
  });

  it("solo un administrador puede eliminar registros", () => {
    expect(canDeleteRecords("ADMIN")).toBe(true);
    expect(canDeleteRecords("MANAGER")).toBe(false);
    expect(canDeleteRecords("CLIENT")).toBe(false);
  });
});
