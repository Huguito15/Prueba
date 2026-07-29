import { NextResponse } from "next/server";
import { z } from "zod";
import { requireStaffApi } from "@/modules/admin/api-guard";
import { prisma } from "@/lib/db";

const schema = z.object({
  question: z.string().min(4).optional(),
  answer: z.string().min(4).optional(),
  category: z.string().min(2).optional(),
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

  await prisma.fAQ.update({ where: { id }, data: parsed.data });
  return NextResponse.json({ ok: true });
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const guard = await requireStaffApi();
  if (!guard.ok) return guard.response;

  const { id } = await params;
  await prisma.fAQ.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
