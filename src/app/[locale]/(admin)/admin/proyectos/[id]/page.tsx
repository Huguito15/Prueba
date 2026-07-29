import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireStaffSession } from "@/modules/admin/guard";
import { AdminShell } from "@/components/admin/admin-shell";
import {
  ProjectCoreEditor,
  PhaseStatusButtons,
  MilestoneForm,
  ApprovalForm,
  InvoiceForm,
  DocumentUploadForm,
  ImageUploadForm,
} from "@/components/admin/project-editor";
import { formatCurrencyEUR, formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Detalle del proyecto",
  robots: { index: false, follow: false },
};

export default async function AdminProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await requireStaffSession();
  const { id } = await params;

  const project = await prisma.project.findUnique({
    where: { id },
    include: {
      client: { include: { user: true } },
      phases: { orderBy: { order: "asc" } },
      milestones: { orderBy: { dueDate: "asc" } },
      documents: { orderBy: { createdAt: "desc" } },
      images: { orderBy: { createdAt: "desc" } },
      approvals: { orderBy: { createdAt: "desc" } },
      invoices: { orderBy: { issuedAt: "desc" } },
    },
  });

  if (!project) notFound();

  return (
    <AdminShell userName={session.user.name} role={session.user.role}>
      <p className="text-xs uppercase tracking-widest text-text-muted">{project.client.user.name}</p>
      <h1 className="mt-1 text-2xl">{project.name}</h1>

      <div className="mt-6">
        <ProjectCoreEditor
          projectId={project.id}
          status={project.status}
          progressPercent={project.progressPercent}
          approvedBudget={project.approvedBudget}
          approvedChanges={project.approvedChanges}
          nextMilestoneNote={project.nextMilestoneNote}
        />
      </div>

      <section className="mt-8">
        <h2 className="text-lg">Fases</h2>
        <ul className="mt-3 flex flex-col gap-2">
          {project.phases.map((phase) => (
            <li key={phase.id} className="flex items-center justify-between rounded-sm border border-border px-3 py-2 text-sm">
              <span>{phase.name}</span>
              <PhaseStatusButtons projectId={project.id} phaseId={phase.id} status={phase.status} />
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-lg">Hitos</h2>
        <ul className="mt-3 flex flex-col gap-2 text-sm">
          {project.milestones.map((m) => (
            <li key={m.id} className="flex justify-between border-b border-border pb-2">
              <span>{m.title}</span>
              <span className="text-text-muted">{m.dueDate ? formatDate(m.dueDate) : "—"}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3">
          <MilestoneForm projectId={project.id} />
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-lg">Documentos</h2>
        <ul className="mt-3 flex flex-col gap-2 text-sm">
          {project.documents.map((d) => (
            <li key={d.id} className="flex justify-between border-b border-border pb-2">
              <span>{d.name} · {d.category}</span>
              <a href={d.fileUrl} className="text-terracotta-deep underline">Ver</a>
            </li>
          ))}
        </ul>
        <div className="mt-3">
          <DocumentUploadForm projectId={project.id} />
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-lg">Fotografías de obra</h2>
        <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {project.images.map((img) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={img.id} src={img.url} alt={img.caption ?? ""} className="aspect-square rounded-sm object-cover" />
          ))}
        </div>
        <div className="mt-3">
          <ImageUploadForm projectId={project.id} />
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-lg">Aprobaciones</h2>
        <ul className="mt-3 flex flex-col gap-2 text-sm">
          {project.approvals.map((a) => (
            <li key={a.id} className="flex justify-between border-b border-border pb-2">
              <span>{a.title}</span>
              <span className="text-text-muted">{a.status}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3">
          <ApprovalForm projectId={project.id} />
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-lg">Facturas</h2>
        <ul className="mt-3 flex flex-col gap-2 text-sm">
          {project.invoices.map((inv) => (
            <li key={inv.id} className="flex justify-between border-b border-border pb-2">
              <span>{inv.number} · {inv.concept}</span>
              <span className="text-text-muted">{formatCurrencyEUR(inv.amount)} · {inv.status}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3">
          <InvoiceForm projectId={project.id} />
        </div>
      </section>
    </AdminShell>
  );
}
