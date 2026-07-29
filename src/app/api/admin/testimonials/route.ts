import { NextResponse } from "next/server";
import { z } from "zod";
import { requireStaffApi } from "@/modules/admin/api-guard";
import { prisma } from "@/lib/db";

const schema = z.object({
  authorName: z.string().min(2),
  location: z.string().min(2),
  quote: z.string().min(10),
  rating: z.coerce.number().min(1).max(5).default(5),
});

export async function POST(req: Request) {
  const guard = await requireStaffApi();
  if (!guard.ok) return guard.response;

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Datos no válidos." }, { status: 400 });
  }

  const testimonial = await prisma.testimonial.create({ data: parsed.data });
  return NextResponse.json({ ok: true, testimonial });
}
