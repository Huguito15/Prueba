import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { canApproveProjectDecision } from "@/modules/auth/permissions";

const schema = z.object({ decision: z.enum(["APPROVED", "REJECTED"]) });

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string; approvalId: string }> }
) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "No autenticado." }, { status: 401 });
  }

  const { id, approvalId } = await params;
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Decisión no válida." }, { status: 400 });
  }

  const project = await prisma.project.findUnique({ where: { id } });
  if (!project) {
    return NextResponse.json({ error: "Proyecto no encontrado." }, { status: 404 });
  }

  const isOwner = canApproveProjectDecision(session.user.role, session.user.clientId, project.clientId);
  if (!isOwner) {
    return NextResponse.json(
      { error: "Solo el cliente propietario del proyecto puede aprobar cambios." },
      { status: 403 }
    );
  }

  const approval = await prisma.projectApproval.findFirst({
    where: { id: approvalId, projectId: id },
  });
  if (!approval) {
    return NextResponse.json({ error: "Aprobación no encontrada." }, { status: 404 });
  }

  const updated = await prisma.projectApproval.update({
    where: { id: approvalId },
    data: { status: parsed.data.decision, resolvedAt: new Date() },
  });

  return NextResponse.json({ ok: true, approval: updated });
}
