import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { randomBytes } from "crypto";
import { z } from "zod";
import { requireStaffApi } from "@/modules/admin/api-guard";
import { prisma } from "@/lib/db";
import { sendEmail } from "@/modules/email/adapter";
import { portalInvitationEmail } from "@/modules/email/templates";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  language: z.enum(["es", "ca", "en"]).default("es"),
});

export async function POST(req: Request) {
  const guard = await requireStaffApi();
  if (!guard.ok) return guard.response;

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Datos no válidos." }, { status: 400 });
  }

  const { name, email, phone, language } = parsed.data;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return NextResponse.json({ error: "Ya existe un usuario con ese correo." }, { status: 409 });
  }

  const temporaryPassword = randomBytes(9).toString("base64");
  const passwordHash = await bcrypt.hash(temporaryPassword, 12);

  const user = await prisma.user.create({
    data: { name, email, passwordHash, role: "CLIENT" },
  });
  const client = await prisma.client.create({
    data: { userId: user.id, phone, language },
  });

  const loginUrl = `${process.env.NEXT_PUBLIC_SITE_URL ?? ""}/portal/login`;
  await sendEmail(email, portalInvitationEmail({ firstName: name.split(" ")[0], loginUrl }));

  return NextResponse.json({ ok: true, clientId: client.id });
}
