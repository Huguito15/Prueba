import { NextResponse } from "next/server";
import { z } from "zod";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { sendEmail } from "@/modules/email/adapter";
import { appointmentRescheduledEmail } from "@/modules/email/templates";
import { formatDate } from "@/lib/utils";

const schema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().regex(/^\d{2}:\d{2}$/),
});

export async function POST(
  req: Request,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params;
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Datos no válidos." }, { status: 400 });
  }

  const appointment = await prisma.appointment.findUnique({ where: { manageToken: token } });
  if (!appointment) {
    return NextResponse.json({ error: "Cita no encontrada." }, { status: 404 });
  }
  if (appointment.status === "CANCELLED") {
    return NextResponse.json({ error: "Esta cita ya ha sido cancelada." }, { status: 409 });
  }

  const newDate = new Date(`${parsed.data.date}T00:00:00Z`);

  try {
    await prisma.$transaction(async (tx) => {
      await tx.availabilitySlot.deleteMany({
        where: {
          date: appointment.date,
          time: appointment.time,
          consultType: appointment.consultType,
        },
      });
      await tx.availabilitySlot.create({
        data: {
          date: newDate,
          time: parsed.data.time,
          consultType: appointment.consultType,
          isBooked: true,
        },
      });
      await tx.appointment.update({
        where: { id: appointment.id },
        data: { date: newDate, time: parsed.data.time, status: "RESCHEDULED" },
      });
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return NextResponse.json(
        { error: "Ese horario ya está reservado. Elige otro." },
        { status: 409 }
      );
    }
    throw error;
  }

  await sendEmail(
    appointment.email,
    appointmentRescheduledEmail({
      firstName: appointment.firstName,
      reference: appointment.reference,
      date: formatDate(newDate),
      time: parsed.data.time,
    })
  );

  return NextResponse.json({ ok: true });
}
