import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { requireStaffSession } from "@/modules/admin/guard";
import { AdminShell } from "@/components/admin/admin-shell";
import { LeadStatusSelect } from "@/components/admin/lead-status-select";
import { Link } from "@/i18n/navigation";
import { LEAD_STATUSES, LEAD_STATUS_LABELS, type LeadStatus } from "@/lib/enums";
import { formatDate } from "@/lib/utils";
import type { Prisma } from "@prisma/client";

export const metadata: Metadata = {
  title: "Leads",
  robots: { index: false, follow: false },
};

export default async function AdminLeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string }>;
}) {
  const session = await requireStaffSession();
  const { status, q } = await searchParams;

  const where: Prisma.LeadWhereInput = {};
  if (status) where.status = status;
  if (q) {
    where.OR = [
      { firstName: { contains: q } },
      { lastName: { contains: q } },
      { email: { contains: q } },
      { reference: { contains: q } },
      { city: { contains: q } },
    ];
  }

  const leads = await prisma.lead.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  return (
    <AdminShell userName={session.user.name} role={session.user.role}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl">Leads</h1>
        <a href="/api/admin/leads/export" className="text-sm text-terracotta-deep underline">
          Exportar CSV
        </a>
      </div>

      <form className="mt-6 flex flex-wrap gap-3" method="get">
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Buscar por nombre, correo, referencia…"
          className="min-h-10 w-64 rounded-sm border border-border px-3 text-sm"
        />
        <select name="status" defaultValue={status ?? ""} className="min-h-10 rounded-sm border border-border px-3 text-sm">
          <option value="">Todos los estados</option>
          {LEAD_STATUSES.map((s) => (
            <option key={s} value={s}>
              {LEAD_STATUS_LABELS[s as LeadStatus]}
            </option>
          ))}
        </select>
        <button type="submit" className="min-h-10 rounded-sm border border-foreground px-4 text-sm">
          Filtrar
        </button>
      </form>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border text-text-muted">
              <th className="py-2 font-medium">Referencia</th>
              <th className="py-2 font-medium">Nombre</th>
              <th className="py-2 font-medium">Proyecto</th>
              <th className="py-2 font-medium">Ciudad</th>
              <th className="py-2 font-medium">Presupuesto</th>
              <th className="py-2 font-medium">Fecha</th>
              <th className="py-2 font-medium">Estado</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id} className="border-b border-border">
                <td className="py-3">
                  <Link href={`/admin/leads/${lead.id}`} className="text-terracotta-deep underline">
                    {lead.reference}
                  </Link>
                </td>
                <td className="py-3">{lead.firstName} {lead.lastName}</td>
                <td className="py-3 text-text-muted">{lead.projectType}</td>
                <td className="py-3 text-text-muted">{lead.city}</td>
                <td className="py-3 text-text-muted">{lead.budgetRange}</td>
                <td className="py-3 text-text-muted">{formatDate(lead.createdAt)}</td>
                <td className="py-3">
                  <LeadStatusSelect leadId={lead.id} status={lead.status} />
                </td>
              </tr>
            ))}
            {leads.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-8 text-center text-text-muted">
                  No hay leads que coincidan con estos filtros.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
