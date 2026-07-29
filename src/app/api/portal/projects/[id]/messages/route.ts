import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

const schema = z.object({ body: z.string().min(1).max(2000) });

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "No autenticado." }, { status: 401 });
  }

  const { id } = await params;
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Mensaje no válido." }, { status: 400 });
  }

  // Un cliente solo puede escribir en sus propios proyectos; el equipo
  // interno (ADMIN/MANAGER) puede escribir en cualquier proyecto que gestione.
  const project = await prisma.project.findUnique({ where: { id } });
  if (!project) {
    return NextResponse.json({ error: "Proyecto no encontrado." }, { status: 404 });
  }

  const isOwner = session.user.role === "CLIENT" && project.clientId === session.user.clientId;
  const isStaff = session.user.role === "ADMIN" || session.user.role === "MANAGER";
  if (!isOwner && !isStaff) {
    return NextResponse.json({ error: "No tienes acceso a este proyecto." }, { status: 403 });
  }

  const message = await prisma.projectMessage.create({
    data: {
      projectId: id,
      authorId: session.user.id,
      body: parsed.data.body,
    },
  });

  return NextResponse.json({ ok: true, message });
}
