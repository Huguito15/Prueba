import { NextResponse } from "next/server";
import { z } from "zod";
import { requireStaffApi } from "@/modules/admin/api-guard";
import { prisma } from "@/lib/db";

const schema = z.object({
  question: z.string().min(4),
  answer: z.string().min(4),
  category: z.string().min(2),
});

export async function POST(req: Request) {
  const guard = await requireStaffApi();
  if (!guard.ok) return guard.response;

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Datos no válidos." }, { status: 400 });
  }

  const faq = await prisma.fAQ.create({ data: parsed.data });
  return NextResponse.json({ ok: true, faq });
}
