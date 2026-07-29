import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireStaffSession } from "@/modules/admin/guard";
import { AdminShell } from "@/components/admin/admin-shell";
import { LeadStatusSelect } from "@/components/admin/lead-status-select";
import { LeadAssigneeSelect } from "@/components/admin/lead-assignee-select";
import { LeadNoteForm } from "@/components/admin/lead-note-form";
import { ConvertLeadButton } from "@/components/admin/convert-lead-button";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Detalle del lead",
  robots: { index: false, follow: false },
};

export default async function AdminLeadDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await requireStaffSession();
  const { id } = await params;

  const [lead, staff] = await Promise.all([
    prisma.lead.findUnique({
      where: { id },
      include: {
        notes: { orderBy: { createdAt: "desc" }, include: { author: true } },
        activities: { orderBy: { createdAt: "desc" } },
        files: true,
        assignee: true,
      },
    }),
    prisma.user.findMany({ where: { role: { in: ["ADMIN", "MANAGER"] } }, select: { id: true, name: true } }),
  ]);

  if (!lead) notFound();

  return (
    <AdminShell userName={session.user.name} role={session.user.role}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-text-muted">{lead.reference}</p>
          <h1 className="mt-1 text-2xl">{lead.firstName} {lead.lastName}</h1>
        </div>
        <div className="flex items-center gap-3">
          <LeadStatusSelect leadId={lead.id} status={lead.status} />
          <ConvertLeadButton leadId={lead.id} />
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="text-lg">Detalles del proyecto</h2>
          <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
            <Item label="Tipo de proyecto" value={lead.projectType} />
            <Item label="Fase de la propiedad" value={lead.propertyStage} />
            <Item label="Ubicación" value={`${lead.city}, ${lead.province}, ${lead.country}`} />
            <Item label="Tipo de inmueble" value={lead.propertyType} />
            <Item label="Superficie" value={lead.surfaceApprox ? `${lead.surfaceApprox} m²` : "—"} />
            <Item label="Estado actual" value={lead.currentCondition} />
            <Item label="Rango de inversión" value={lead.budgetRange} />
            <Item label="Calendario" value={lead.timeline} />
            <Item label="Idioma preferido" value={lead.preferredLanguage} />
            <Item label="Contacto preferido" value={lead.preferredContact} />
            <Item label="Cómo nos conoció" value={lead.source} />
            <Item label="Correo" value={lead.email} />
            <Item label="Teléfono" value={lead.phone} />
          </dl>

          <h2 className="mt-8 text-lg">Necesidades descritas</h2>
          <p className="mt-2 whitespace-pre-line text-sm text-text-muted">{lead.needsDescription}</p>

          {lead.files.length > 0 ? (
            <>
              <h2 className="mt-8 text-lg">Archivos adjuntos</h2>
              <ul className="mt-2 flex flex-col gap-1 text-sm">
                {lead.files.map((f) => (
                  <li key={f.id}>
                    <a href={f.url} className="text-terracotta-deep underline" target="_blank" rel="noreferrer">
                      {f.originalName}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          ) : null}

          <h2 className="mt-8 text-lg">Notas internas</h2>
          <div className="mt-2">
            <LeadNoteForm leadId={lead.id} />
          </div>
          <ul className="mt-4 flex flex-col gap-3">
            {lead.notes.map((note) => (
              <li key={note.id} className="rounded-sm border border-border p-3 text-sm">
                <p>{note.body}</p>
                <p className="mt-1 text-xs text-text-muted">
                  {note.author.name} · {formatDate(note.createdAt)}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-lg">Responsable</h2>
          <div className="mt-2">
            <LeadAssigneeSelect leadId={lead.id} assigneeId={lead.assigneeId} staff={staff} />
          </div>

          <h2 className="mt-8 text-lg">Historial de actividad</h2>
          <ul className="mt-2 flex flex-col gap-2 text-xs text-text-muted">
            {lead.activities.map((a) => (
              <li key={a.id} className="border-b border-border pb-2">
                <p>{a.detail}</p>
                <p>{formatDate(a.createdAt)}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AdminShell>
  );
}

function Item({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-text-muted">{label}</dt>
      <dd className="mt-1 font-medium">{value}</dd>
    </div>
  );
}
