import { NextResponse } from "next/server";
import { z } from "zod";
import { requireStaffApi } from "@/modules/admin/api-guard";
import { prisma } from "@/lib/db";
import { generateReference } from "@/lib/utils";
import { sendEmail } from "@/modules/email/adapter";
import {
  newDocumentEmail,
  approvalRequestEmail,
  invoiceAvailableEmail,
} from "@/modules/email/templates";
import { formatCurrencyEUR } from "@/lib/utils";

const milestoneSchema = z.object({
  type: z.literal("milestone"),
  title: z.string().min(2),
  dueDate: z.string().optional(),
  description: z.string().optional(),
});

const documentSchema = z.object({
  type: z.literal("document"),
  name: z.string().min(2),
  category: z.string().min(2),
  fileUrl: z.string().min(1),
  fileSize: z.coerce.number(),
  mimeType: z.string(),
});

const imageSchema = z.object({
  type: z.literal("image"),
  url: z.string().min(1),
  caption: z.string().optional(),
  phase: z.string().optional(),
});

const approvalSchema = z.object({
  type: z.literal("approval"),
  title: z.string().min(2),
  description: z.string().min(2),
  amount: z.coerce.number().optional(),
});

const invoiceSchema = z.object({
  type: z.literal("invoice"),
  concept: z.string().min(2),
  amount: z.coerce.number(),
  dueAt: z.string(),
});

const updateSchema = z.object({
  type: z.literal("update"),
  title: z.string().min(2),
  body: z.string().min(2),
});

const schema = z.discriminatedUnion("type", [
  milestoneSchema,
  documentSchema,
  imageSchema,
  approvalSchema,
  invoiceSchema,
  updateSchema,
]);

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const guard = await requireStaffApi();
  if (!guard.ok) return guard.response;

  const { id } = await params;
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Datos no válidos." }, { status: 400 });
  }

  const project = await prisma.project.findUnique({
    where: { id },
    include: { client: { include: { user: true } } },
  });
  if (!project) {
    return NextResponse.json({ error: "Proyecto no encontrado." }, { status: 404 });
  }

  const data = parsed.data;
  const clientEmail = project.client.user.email;
  const clientFirstName = project.client.user.name.split(" ")[0];

  switch (data.type) {
    case "milestone": {
      const milestone = await prisma.projectMilestone.create({
        data: {
          projectId: id,
          title: data.title,
          dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
          description: data.description,
        },
      });
      return NextResponse.json({ ok: true, milestone });
    }
    case "document": {
      const document = await prisma.projectDocument.create({
        data: {
          projectId: id,
          name: data.name,
          category: data.category,
          fileUrl: data.fileUrl,
          fileSize: data.fileSize,
          mimeType: data.mimeType,
        },
      });
      await sendEmail(
        clientEmail,
        newDocumentEmail({ firstName: clientFirstName, documentName: data.name, projectName: project.name })
      );
      return NextResponse.json({ ok: true, document });
    }
    case "image": {
      const image = await prisma.projectImage.create({
        data: { projectId: id, url: data.url, caption: data.caption, phase: data.phase },
      });
      return NextResponse.json({ ok: true, image });
    }
    case "approval": {
      const approval = await prisma.projectApproval.create({
        data: {
          projectId: id,
          title: data.title,
          description: data.description,
          amount: data.amount,
        },
      });
      await sendEmail(
        clientEmail,
        approvalRequestEmail({ firstName: clientFirstName, title: data.title, projectName: project.name })
      );
      return NextResponse.json({ ok: true, approval });
    }
    case "invoice": {
      const number = generateReference("FACT");
      const invoice = await prisma.invoice.create({
        data: {
          number,
          projectId: id,
          clientId: project.clientId,
          concept: data.concept,
          amount: data.amount,
          dueAt: new Date(data.dueAt),
        },
      });
      await sendEmail(
        clientEmail,
        invoiceAvailableEmail({
          firstName: clientFirstName,
          invoiceNumber: number,
          amount: formatCurrencyEUR(data.amount),
        })
      );
      return NextResponse.json({ ok: true, invoice });
    }
    case "update": {
      const update = await prisma.projectUpdate.create({
        data: { projectId: id, title: data.title, body: data.body },
      });
      return NextResponse.json({ ok: true, update });
    }
  }
}
