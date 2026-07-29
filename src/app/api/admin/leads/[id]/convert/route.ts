import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { randomBytes } from "crypto";
import { requireStaffApi } from "@/modules/admin/api-guard";
import { prisma } from "@/lib/db";
import { logAudit } from "@/modules/admin/audit";
import { sendEmail } from "@/modules/email/adapter";
import { portalInvitationEmail } from "@/modules/email/templates";

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const guard = await requireStaffApi();
  if (!guard.ok) return guard.response;

  const { id } = await params;
  const lead = await prisma.lead.findUnique({ where: { id } });
  if (!lead) {
    return NextResponse.json({ error: "Lead no encontrado." }, { status: 404 });
  }

  const existingUser = await prisma.user.findUnique({
    where: { email: lead.email },
    include: { client: true },
  });

  let clientId: string;

  if (existingUser?.client) {
    clientId = existingUser.client.id;
  } else {
    const temporaryPassword = randomBytes(9).toString("base64");
    const passwordHash = await bcrypt.hash(temporaryPassword, 12);

    const user =
      existingUser ??
      (await prisma.user.create({
        data: {
          name: `${lead.firstName} ${lead.lastName}`,
          email: lead.email,
          passwordHash,
          role: "CLIENT",
        },
      }));

    const client = await prisma.client.create({
      data: {
        userId: user.id,
        phone: lead.phone,
        language: lead.preferredLanguage,
      },
    });
    clientId = client.id;

    const loginUrl = `${process.env.NEXT_PUBLIC_SITE_URL ?? ""}/portal/login`;
    await sendEmail(
      lead.email,
      portalInvitationEmail({ firstName: lead.firstName, loginUrl })
    );
  }

  await prisma.lead.update({ where: { id }, data: { status: "GANADO" } });
  await prisma.leadActivity.create({
    data: { leadId: id, type: "CONVERTED", detail: "Lead convertido en cliente" },
  });
  await logAudit({
    actorId: guard.session.user.id,
    action: "LEAD_CONVERTED",
    entity: "Lead",
    entityId: id,
  });

  return NextResponse.json({ ok: true, clientId });
}
