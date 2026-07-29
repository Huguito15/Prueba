import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { checkRateLimit, getClientKey } from "@/lib/rate-limit";
import { sendEmail } from "@/modules/email/adapter";
import { passwordResetEmail } from "@/modules/email/templates";

const schema = z.object({ email: z.string().email() });

export async function POST(req: Request) {
  const rl = checkRateLimit(`forgot-password:${getClientKey(req)}`);
  if (!rl.allowed) {
    return NextResponse.json({ error: "Demasiadas solicitudes." }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Correo no válido." }, { status: 400 });
  }

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email.toLowerCase() } });

  // Nunca revelamos si el correo existe o no en el sistema.
  if (user) {
    const token = randomBytes(32).toString("hex");
    await prisma.passwordResetToken.create({
      data: {
        token,
        userId: user.id,
        expiresAt: new Date(Date.now() + 60 * 60 * 1000),
      },
    });

    const resetUrl = `${process.env.NEXT_PUBLIC_SITE_URL ?? ""}/portal/restablecer/${token}`;
    await sendEmail(
      user.email,
      passwordResetEmail({ firstName: user.name.split(" ")[0], resetUrl })
    );
  }

  return NextResponse.json({ ok: true });
}
