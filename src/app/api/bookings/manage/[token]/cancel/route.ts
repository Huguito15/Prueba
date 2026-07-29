import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { sendEmail } from "@/modules/email/adapter";
import { appointmentCancellationEmail } from "@/modules/email/templates";

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params;

  const appointment = await prisma.appointment.findUnique({
    where: { manageToken: token },
  });

  if (!appointment) {
    return NextResponse.json({ error: "Cita no encontrada." }, { status: 404 });
  }

  if (appointment.status === "CANCELLED") {
    return NextResponse.json({ ok: true, alreadyCancelled: true });
  }

  await prisma.$transaction([
    prisma.appointment.update({
      where: { id: appointment.id },
      data: { status: "CANCELLED" },
    }),
    prisma.availabilitySlot.deleteMany({
      where: {
        date: appointment.date,
        time: appointment.time,
        consultType: appointment.consultType,
      },
    }),
  ]);

  await sendEmail(
    appointment.email,
    appointmentCancellationEmail({
      firstName: appointment.firstName,
      reference: appointment.reference,
    })
  );

  return NextResponse.json({ ok: true });
}
