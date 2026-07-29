import { NextResponse } from "next/server";
import { z } from "zod";
import { requireStaffApi } from "@/modules/admin/api-guard";
import { prisma } from "@/lib/db";
import { APPOINTMENT_STATUSES } from "@/lib/enums";

const schema = z.object({ status: z.enum(APPOINTMENT_STATUSES) });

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
    return NextResponse.json({ error: "Estado no válido." }, { status: 400 });
  }

  const appointment = await prisma.appointment.findUnique({ where: { id } });
  if (!appointment) {
    return NextResponse.json({ error: "Cita no encontrada." }, { status: 404 });
  }

  await prisma.appointment.update({ where: { id }, data: { status: parsed.data.status } });

  if (parsed.data.status === "CANCELLED") {
    await prisma.availabilitySlot.deleteMany({
      where: { date: appointment.date, time: appointment.time, consultType: appointment.consultType },
    });
  }

  return NextResponse.json({ ok: true });
}
