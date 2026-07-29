import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { checkRateLimit, getClientKey } from "@/lib/rate-limit";
import { sendEmail } from "@/modules/email/adapter";
import { business } from "@/lib/business";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  subject: z.string().min(2),
  message: z.string().min(10).max(3000),
  website: z.string().max(0).optional().or(z.literal("")),
});

export async function POST(req: Request) {
  const rl = checkRateLimit(`contact:${getClientKey(req)}`);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Demasiadas solicitudes. Inténtalo más tarde." },
      { status: 429 }
    );
  }

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Datos no válidos." }, { status: 400 });
  }

  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  const { name, email, phone, subject, message } = parsed.data;

  await prisma.contactSubmission.create({
    data: { name, email, phone, subject, message },
  });

  await sendEmail(business.emailGeneral, {
    subject: `Nuevo mensaje de contacto: ${subject}`,
    html: `<p>${name} (${email}${phone ? `, ${phone}` : ""}) escribió:</p><p>${message}</p>`,
    text: `${name} (${email}${phone ? `, ${phone}` : ""}) escribió:\n\n${message}`,
  });

  return NextResponse.json({ ok: true });
}
