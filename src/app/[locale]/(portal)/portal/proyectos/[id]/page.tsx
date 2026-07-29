import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { auth } from "@/lib/auth";
import { PortalShell } from "@/components/portal/portal-shell";
import { ProjectMessages } from "@/components/portal/project-messages";
import { ProjectApprovals } from "@/components/portal/project-approvals";
import { DownloadLink } from "@/components/portal/download-link";
import { getProjectForClient } from "@/modules/portal/data";
import { formatCurrencyEUR, formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Detalle del proyecto",
  robots: { index: false, follow: false },
};

const PHASE_LABELS: Record<string, string> = {
  PENDING: "Pendiente",
  IN_PROGRESS: "En curso",
  COMPLETED: "Completado",
};

export default async function PortalProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await auth();
  if (!session?.user.clientId) notFound();

  const project = await getProjectForClient(id, session.user.clientId);
  if (!project) notFound();

  return (
    <PortalShell userName={session.user.name}>
      <p className="text-xs uppercase tracking-widest text-text-muted">{project.location}</p>
      <h1 className="mt-1 text-3xl">{project.name}</h1>

      <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-border">
        <div className="h-full bg-terracotta-deep" style={{ width: `${project.progressPercent}%` }} />
      </div>
      <p className="mt-2 text-sm text-text-muted">{project.progressPercent}% completado</p>

      <dl className="mt-8 grid grid-cols-2 gap-4 border-y border-border py-6 text-sm sm:grid-cols-4">
        <div>
          <dt className="text-text-muted">Estado</dt>
          <dd className="mt-1 font-medium">{project.status}</dd>
        </div>
        <div>
          <dt className="text-text-muted">Responsable</dt>
          <dd className="mt-1 font-medium">{project.manager?.name ?? "—"}</dd>
        </div>
        <div>
          <dt className="text-text-muted">Presupuesto aprobado</dt>
          <dd className="mt-1 font-medium">
            {project.approvedBudget ? formatCurrencyEUR(project.approvedBudget) : "—"}
          </dd>
        </div>
        <div>
          <dt className="text-text-muted">Cambios aprobados</dt>
          <dd className="mt-1 font-medium">{formatCurrencyEUR(project.approvedChanges)}</dd>
        </div>
        {project.startDate ? (
          <div>
            <dt className="text-text-muted">Inicio</dt>
            <dd className="mt-1 font-medium">{formatDate(project.startDate)}</dd>
          </div>
        ) : null}
        {project.targetEndDate ? (
          <div>
            <dt className="text-text-muted">Entrega prevista</dt>
            <dd className="mt-1 font-medium">{formatDate(project.targetEndDate)}</dd>
          </div>
        ) : null}
        {project.nextMilestoneNote ? (
          <div className="col-span-2">
            <dt className="text-text-muted">Próximo hito</dt>
            <dd className="mt-1 font-medium">{project.nextMilestoneNote}</dd>
          </div>
        ) : null}
      </dl>

      <section className="mt-10">
        <h2 className="text-xl">Fases</h2>
        <ol className="mt-4 flex flex-col gap-2">
          {project.phases.map((phase) => (
            <li
              key={phase.id}
              className="flex items-center justify-between rounded-sm border border-border px-4 py-3 text-sm"
            >
              <span>{phase.name}</span>
              <span
                className={
                  phase.status === "COMPLETED"
                    ? "text-olive"
                    : phase.status === "IN_PROGRESS"
                      ? "text-terracotta-deep"
                      : "text-text-muted"
                }
              >
                {PHASE_LABELS[phase.status] ?? phase.status}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {project.milestones.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-xl">Próximos hitos</h2>
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            {project.milestones.map((m) => (
              <li key={m.id} className="flex items-center justify-between border-b border-border pb-2">
                <span>{m.title}</span>
                <span className="text-text-muted">
                  {m.dueDate ? formatDate(m.dueDate) : "—"} {m.completed ? "· Completado" : ""}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {project.images.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-xl">Fotografías de obra</h2>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {project.images.map((image) => (
              <div key={image.id} className="relative aspect-square overflow-hidden rounded-sm">
                <Image src={image.url} alt={image.caption ?? project.name} fill sizes="200px" className="object-cover" />
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {project.documents.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-xl">Documentos</h2>
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            {project.documents.map((doc) => (
              <li key={doc.id} className="flex items-center justify-between border-b border-border pb-2">
                <span>{doc.name} <span className="text-text-muted">· {doc.category}</span></span>
                <DownloadLink href={doc.fileUrl} name={doc.name}>
                  Descargar
                </DownloadLink>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="mt-10">
        <h2 className="text-xl">Aprobaciones pendientes</h2>
        <div className="mt-4">
          <ProjectApprovals projectId={project.id} approvals={project.approvals} />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl">Mensajes</h2>
        <div className="mt-4">
          <ProjectMessages
            projectId={project.id}
            messages={project.messages.map((m) => ({
              id: m.id,
              body: m.body,
              createdAt: m.createdAt.toISOString(),
              authorName: m.author.name,
              authorIsClient: m.author.role === "CLIENT",
            }))}
          />
        </div>
      </section>
    </PortalShell>
  );
}
