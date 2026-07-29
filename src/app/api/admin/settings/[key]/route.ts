import { NextResponse } from "next/server";
import { requireStaffApi } from "@/modules/admin/api-guard";
import { prisma } from "@/lib/db";

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ key: string }> }
) {
  const guard = await requireStaffApi();
  if (!guard.ok) return guard.response;

  const { key } = await params;
  await prisma.siteSetting.delete({ where: { key } });
  return NextResponse.json({ ok: true });
}
