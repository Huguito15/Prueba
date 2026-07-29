import { prisma } from "@/lib/db";

export async function logAudit(params: {
  actorId?: string | null;
  action: string;
  entity: string;
  entityId?: string;
  detail?: string;
}) {
  await prisma.auditLog.create({
    data: {
      actorId: params.actorId ?? null,
      action: params.action,
      entity: params.entity,
      entityId: params.entityId,
      detail: params.detail,
    },
  });
}
