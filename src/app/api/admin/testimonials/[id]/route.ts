import { NextResponse } from "next/server";
import { requireStaffApi } from "@/modules/admin/api-guard";
import { prisma } from "@/lib/db";

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const guard = await requireStaffApi();
  if (!guard.ok) return guard.response;

  const { id } = await params;
  await prisma.testimonial.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
