import { NextResponse } from "next/server";
import { z } from "zod";
import { requireStaffApi } from "@/modules/admin/api-guard";
import { prisma } from "@/lib/db";
import { logAudit } from "@/modules/admin/audit";
import { DEFAULT_PROJECT_PHASES } from "@/modules/admin/project-phases";

const schema = z.object({
  name: z.string().min(3),
  slug: z
    .string()
    .min(3)
    .regex(/^[a-z0-9-]+$/, "El identificador solo puede contener minúsculas, números y guiones"),
  clientId: z.string().min(1),
  managerId: z.string().optional(),
  location: z.string().min(2),
  serviceType: z.string().min(2),
  approvedBudget: z.coerce.number().optional(),
  startDate: z.string().optional(),
  targetEndDate: z.string().optional(),
});

export async function POST(req: Request) {
  const guard = await requireStaffApi();
  if (!guard.ok) return guard.response;

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Datos no válidos." },
      { status: 400 }
    );
  }

  const data = parsed.data;

  const existing = await prisma.project.findUnique({ where: { slug: data.slug } });
  if (existing) {
    return NextResponse.json({ error: "Ya existe un proyecto con ese identificador." }, { status: 409 });
  }

  const project = await prisma.project.create({
    data: {
      name: data.name,
      slug: data.slug,
      clientId: data.clientId,
      managerId: data.managerId || null,
      location: data.location,
      serviceType: data.serviceType,
      approvedBudget: data.approvedBudget,
      startDate: data.startDate ? new Date(data.startDate) : undefined,
      targetEndDate: data.targetEndDate ? new Date(data.targetEndDate) : undefined,
      phases: {
        create: DEFAULT_PROJECT_PHASES.map((name, i) => ({ name, order: i, status: "PENDING" })),
      },
    },
  });

  await logAudit({
    actorId: guard.session.user.id,
    action: "PROJECT_CREATED",
    entity: "Project",
    entityId: project.id,
  });

  return NextResponse.json({ ok: true, project });
}
