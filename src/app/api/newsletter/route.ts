import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { checkRateLimit, getClientKey } from "@/lib/rate-limit";

const schema = z.object({
  email: z.string().email(),
  language: z.enum(["es", "ca", "en"]).default("es"),
});

export async function POST(req: Request) {
  const rl = checkRateLimit(`newsletter:${getClientKey(req)}`);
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

  const { email, language } = parsed.data;

  await prisma.newsletterSubscriber.upsert({
    where: { email },
    update: { language },
    create: { email, language },
  });

  return NextResponse.json({ ok: true });
}
