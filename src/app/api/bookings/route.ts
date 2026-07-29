import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { bookingRequestSchema } from "@/modules/booking/schema";
import { checkRateLimit, getClientKey } from "@/lib/rate-limit";
import { generateReference, formatDate } from "@/lib/utils";
import { consultationTypes } from "@/lib/business";
import { sendEmail } from "@/modules/email/adapter";
import { appointmentConfirmationEmail } from "@/modules/email/templates";
import { isStripeConfigured } from "@/modules/payments/adapter";

export async function POST(req: Request) {
  const rl = checkRateLimit(`bookings:${getClientKey(req)}`);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Demasiadas solicitudes. Inténtalo de nuevo en unos minutos." },
      { status: 429 }
    );
  }

  const body = await req.json().catch(() => null);
  const parsed = bookingRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Datos no válidos.", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const consultation = consultationTypes.find((c) => c.slug === data.consultType)!;
  const dateObj = new Date(`${data.date}T00:00:00Z`);

  try {
    const { appointment } = await prisma.$transaction(async (tx) => {
      // La restricción única (date, time, consultType) es la que impide
      // realmente la doble reserva a nivel de base de datos.
      await tx.availabilitySlot.create({
        data: {
          date: dateObj,
          time: data.time,
          consultType: data.consultType,
          isBooked: true,
        },
      });

      const reference = generateReference("CITA");
      const manageToken = randomBytes(24).toString("hex");

      const created = await tx.appointment.create({
        data: {
          reference,
          consultType: data.consultType,
          date: dateObj,
          time: data.time,
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone,
          notes: data.notes,
          status: "CONFIRMED",
          price: consultation.price,
          manageToken,
          payment: {
            create: {
              amount: consultation.price,
              currency: "EUR",
              status: isStripeConfigured() ? "PAID" : "DEMO",
              provider: isStripeConfigured() ? "stripe" : "demo",
            },
          },
        },
      });

      return { appointment: created };
    });

    const manageUrl = `${process.env.NEXT_PUBLIC_SITE_URL ?? ""}/consulta/gestionar/${appointment.manageToken}`;

    await sendEmail(
      data.email,
      appointmentConfirmationEmail({
        firstName: data.firstName,
        reference: appointment.reference,
        date: formatDate(dateObj),
        time: data.time,
        consultTypeName: consultation.name,
        manageUrl,
      })
    );

    return NextResponse.json({
      ok: true,
      reference: appointment.reference,
      manageToken: appointment.manageToken,
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        { error: "Ese horario ya ha sido reservado por otra persona. Elige otro." },
        { status: 409 }
      );
    }
    throw error;
  }
}
