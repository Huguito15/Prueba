import { NextResponse } from "next/server";
import { z } from "zod";
import { requireStaffApi } from "@/modules/admin/api-guard";
import { prisma } from "@/lib/db";
import { logAudit } from "@/modules/admin/audit";
import { PROJECT_STATUSES } from "@/lib/enums";

const schema = z.object({
  status: z.enum(PROJECT_STATUSES).optional(),
  progressPercent: z.coerce.number().min(0).max(100).optional(),
  approvedBudget: z.coerce.number().optional(),
  approvedChanges: z.coerce.number().optional(),
  nextMilestoneNote: z.string().optional(),
  targetEndDate: z.string().optional(),
  managerId: z.string().nullable().optional(),
});

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const guard = await requireStaffApi();
  if (!guard.ok) return guard.response;

  const { id } = await params;
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Datos no válidos." }, { status: 400 });
  }

  const { targetEndDate, ...rest } = parsed.data;

  await prisma.project.update({
    where: { id },
    data: {
      ...rest,
      targetEndDate: targetEndDate ? new Date(targetEndDate) : undefined,
    },
  });

  await logAudit({
    actorId: guard.session.user.id,
    action: "PROJECT_UPDATED",
    entity: "Project",
    entityId: id,
  });

  return NextResponse.json({ ok: true });
}
