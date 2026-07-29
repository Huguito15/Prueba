import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import {
  generateSlotCandidates,
  filterAvailableSlots,
  slotKey,
} from "@/modules/booking/availability";
import { consultationTypes } from "@/lib/business";

const AVAILABILITY_WINDOW_DAYS = 30;

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const consultType = searchParams.get("consultType");

  if (!consultType || !consultationTypes.some((c) => c.slug === consultType)) {
    return NextResponse.json({ error: "Tipo de consulta no válido." }, { status: 400 });
  }

  const candidates = generateSlotCandidates(new Date(), AVAILABILITY_WINDOW_DAYS);

  const booked = await prisma.appointment.findMany({
    where: {
      consultType,
      status: { in: ["PENDING_PAYMENT", "CONFIRMED", "RESCHEDULED"] },
    },
    select: { date: true, time: true },
  });

  const bookedKeys = new Set(
    booked.map((b) => slotKey(b.date.toISOString().slice(0, 10), b.time))
  );

  const available = filterAvailableSlots(candidates, bookedKeys);

  const byDate = available.reduce<Record<string, string[]>>((acc, slot) => {
    acc[slot.date] = acc[slot.date] ? [...acc[slot.date], slot.time] : [slot.time];
    return acc;
  }, {});

  return NextResponse.json({ slots: byDate });
}
