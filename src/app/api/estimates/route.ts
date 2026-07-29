import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { estimatorSubmitSchema } from "@/modules/estimator/schema";
import { calculateEstimate } from "@/modules/estimator/calculator";
import { checkRateLimit, getClientKey } from "@/lib/rate-limit";
import { generateReference, formatCurrencyEUR } from "@/lib/utils";
import { sendEmail } from "@/modules/email/adapter";

export async function POST(req: Request) {
  const rl = checkRateLimit(`estimates:${getClientKey(req)}`);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Demasiadas solicitudes. Inténtalo más tarde." },
      { status: 429 }
    );
  }

  const body = await req.json().catch(() => null);
  const parsed = estimatorSubmitSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Datos no válidos." }, { status: 400 });
  }

  const { email, saveResult, ...input } = parsed.data;
  const result = calculateEstimate(input);
  const reference = generateReference("EST");

  await prisma.estimate.create({
    data: {
      reference,
      city: input.city,
      propertyType: input.propertyType,
      surface: input.surface,
      currentCondition: input.currentCondition,
      finishQuality: input.finishQuality,
      interventionLevel: input.interventionLevel,
      servicesJson: JSON.stringify(input.services),
      furnitureIncluded: input.furnitureIncluded,
      complexity: input.complexity,
      urgency: input.urgency,
      energyEfficiency: input.energyEfficiency,
      resultJson: JSON.stringify(result),
      email: email || null,
      savedByUser: Boolean(saveResult),
    },
  });

  if (email) {
    await sendEmail(email, {
      subject: "Tu estimación orientativa de AUREA Habitat",
      html: `<p>Referencia: ${reference}</p>
        <p>Coste de obra estimado: ${formatCurrencyEUR(result.constructionCost.min)} – ${formatCurrencyEUR(result.constructionCost.max)}</p>
        <p>Honorarios profesionales: ${formatCurrencyEUR(result.professionalFees.min)} – ${formatCurrencyEUR(result.professionalFees.max)}</p>
        <p>Inversión total orientativa: ${formatCurrencyEUR(result.totalInvestment.min)} – ${formatCurrencyEUR(result.totalInvestment.max)}</p>
        <p style="font-size:12px;color:#676761;">Esta estimación no constituye un presupuesto ni una oferta contractual.</p>`,
      text: `Referencia: ${reference}\nInversión total orientativa: ${formatCurrencyEUR(result.totalInvestment.min)} - ${formatCurrencyEUR(result.totalInvestment.max)}\nEsta estimación no constituye un presupuesto ni una oferta contractual.`,
    });
  }

  return NextResponse.json({ ok: true, reference, result });
}
