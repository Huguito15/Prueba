import { NextResponse } from "next/server";
import { z } from "zod";
import { requireStaffApi } from "@/modules/admin/api-guard";
import { prisma } from "@/lib/db";
import { logAudit } from "@/modules/admin/audit";
import { LEAD_STATUSES } from "@/lib/enums";

const schema = z.object({
  status: z.enum(LEAD_STATUSES).optional(),
  assigneeId: z.string().nullable().optional(),
  followUpDate: z.string().nullable().optional(),
  note: z.string().min(1).optional(),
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

  const lead = await prisma.lead.findUnique({ where: { id } });
  if (!lead) {
    return NextResponse.json({ error: "Lead no encontrado." }, { status: 404 });
  }

  const { note, followUpDate, ...rest } = parsed.data;

  if (Object.keys(rest).length > 0 || followUpDate !== undefined) {
    await prisma.lead.update({
      where: { id },
      data: {
        ...rest,
        followUpDate: followUpDate ? new Date(followUpDate) : followUpDate === null ? null : undefined,
      },
    });

    if (rest.status) {
      await prisma.leadActivity.create({
        data: { leadId: id, type: "STATUS_CHANGE", detail: `Estado actualizado a ${rest.status}` },
      });
      await logAudit({
        actorId: guard.session.user.id,
        action: "LEAD_STATUS_CHANGE",
        entity: "Lead",
        entityId: id,
        detail: rest.status,
      });
    }
    if (rest.assigneeId !== undefined) {
      await prisma.leadActivity.create({
        data: { leadId: id, type: "ASSIGNEE_CHANGE", detail: "Responsable actualizado" },
      });
    }
  }

  if (note) {
    await prisma.leadNote.create({
      data: { leadId: id, authorId: guard.session.user.id, body: note },
    });
    await prisma.leadActivity.create({
      data: { leadId: id, type: "NOTE_ADDED", detail: "Nota añadida" },
    });
  }

  return NextResponse.json({ ok: true });
}
