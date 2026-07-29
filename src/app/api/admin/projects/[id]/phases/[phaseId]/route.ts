import { NextResponse } from "next/server";
import { z } from "zod";
import { requireStaffApi } from "@/modules/admin/api-guard";
import { prisma } from "@/lib/db";
import { PHASE_STATUSES } from "@/lib/enums";

const schema = z.object({ status: z.enum(PHASE_STATUSES) });

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string; phaseId: string }> }
) {
  const guard = await requireStaffApi();
  if (!guard.ok) return guard.response;

  const { id, phaseId } = await params;
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Estado no válido." }, { status: 400 });
  }

  const phase = await prisma.projectPhase.findFirst({ where: { id: phaseId, projectId: id } });
  if (!phase) {
    return NextResponse.json({ error: "Fase no encontrada." }, { status: 404 });
  }

  await prisma.projectPhase.update({ where: { id: phaseId }, data: { status: parsed.data.status } });

  return NextResponse.json({ ok: true });
}
