import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { leadFormSchema } from "@/modules/leads/schema";
import { checkRateLimit, getClientKey } from "@/lib/rate-limit";
import { generateReference } from "@/lib/utils";
import { sendEmail } from "@/modules/email/adapter";
import { leadConfirmationEmail, newLeadInternalEmail } from "@/modules/email/templates";
import { business } from "@/lib/business";
import { BUDGET_RANGES, PROJECT_TYPES } from "@/modules/leads/constants";

export async function POST(req: Request) {
  const rl = checkRateLimit(`leads:${getClientKey(req)}`);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Demasiadas solicitudes. Inténtalo de nuevo en unos minutos." },
      { status: 429 }
    );
  }

  const body = await req.json().catch(() => null);
  const parsed = leadFormSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Datos no válidos.", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  // Honeypot: si el campo "website" llega relleno, es un envío automatizado.
  if (parsed.data.website) {
    return NextResponse.json({ ok: true, reference: "N/A" });
  }

  const data = parsed.data;
  const reference = generateReference("LEAD");

  const lead = await prisma.lead.create({
    data: {
      reference,
      status: "NUEVO",
      projectType: data.projectType,
      propertyStage: data.propertyStage,
      country: data.country,
      province: data.province,
      city: data.city,
      postalCode: data.postalCode,
      address: data.address || null,
      propertyType: data.propertyType,
      surfaceApprox: data.surfaceApprox ?? null,
      currentCondition: data.currentCondition,
      rooms: data.rooms ?? null,
      isProtected: data.isProtected,
      mainUse: data.mainUse,
      budgetRange: data.budgetRange,
      timeline: data.timeline,
      needsDescription: data.needsDescription,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      preferredLanguage: data.preferredLanguage,
      preferredContact: data.preferredContact,
      bestTime: data.bestTime ?? null,
      source: data.source,
      newsletterOptIn: data.newsletterOptIn,
      privacyAccepted: data.privacyAccepted,
      activities: {
        create: { type: "CREATED", detail: "Solicitud recibida desde el cuestionario público." },
      },
      files:
        data.fileIds.length > 0
          ? { connect: data.fileIds.map((id) => ({ id })) }
          : undefined,
    },
  });

  if (data.newsletterOptIn) {
    await prisma.newsletterSubscriber.upsert({
      where: { email: data.email },
      update: { language: data.preferredLanguage },
      create: { email: data.email, language: data.preferredLanguage },
    });
  }

  const projectTypeLabel =
    PROJECT_TYPES.find((p) => p.value === data.projectType)?.label ?? data.projectType;
  const budgetLabel =
    BUDGET_RANGES.find((b) => b.value === data.budgetRange)?.label ?? data.budgetRange;

  await sendEmail(
    data.email,
    leadConfirmationEmail({ firstName: data.firstName, reference })
  );
  await sendEmail(
    business.emailProjects,
    newLeadInternalEmail({
      reference,
      projectType: projectTypeLabel,
      city: data.city,
      budgetRange: budgetLabel,
      fullName: `${data.firstName} ${data.lastName}`,
    })
  );

  return NextResponse.json({ ok: true, reference, leadId: lead.id });
}
