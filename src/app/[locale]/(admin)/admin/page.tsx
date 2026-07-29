import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { requireStaffSession } from "@/modules/admin/guard";
import { AdminShell } from "@/components/admin/admin-shell";
import { BarChart } from "@/components/admin/bar-chart";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Panel de administración",
  robots: { index: false, follow: false },
};

export default async function AdminDashboardPage() {
  const session = await requireStaffSession();

  const [newLeads, pendingLeads, upcomingAppointments, activeProjects, pendingInvoices, upcomingMilestones, allLeads] =
    await Promise.all([
      prisma.lead.count({ where: { status: "NUEVO" } }),
      prisma.lead.count({
        where: { status: { notIn: ["GANADO", "PERDIDO", "ARCHIVADO"] } },
      }),
      prisma.appointment.count({
        where: { status: { in: ["CONFIRMED", "PENDING_PAYMENT", "RESCHEDULED"] }, date: { gte: new Date() } },
      }),
      prisma.project.count({ where: { status: "IN_PROGRESS" } }),
      prisma.invoice.count({ where: { status: { in: ["PENDING", "OVERDUE"] } } }),
      prisma.projectMilestone.findMany({
        where: { completed: false },
        orderBy: { dueDate: "asc" },
        take: 5,
        include: { project: true },
      }),
      prisma.lead.findMany({ select: { status: true, source: true, budgetRange: true, createdAt: true } }),
    ]);

  const monthly = new Map<string, number>();
  const bySource = new Map<string, number>();
  const byBudget = new Map<string, number>();

  for (const lead of allLeads) {
    const monthKey = new Intl.DateTimeFormat("es-ES", { month: "short", year: "2-digit" }).format(lead.createdAt);
    monthly.set(monthKey, (monthly.get(monthKey) ?? 0) + 1);
    bySource.set(lead.source, (bySource.get(lead.source) ?? 0) + 1);
    byBudget.set(lead.budgetRange, (byBudget.get(lead.budgetRange) ?? 0) + 1);
  }

  const won = allLeads.filter((l) => l.status === "GANADO").length;
  const conversionRate = allLeads.length > 0 ? Math.round((won / allLeads.length) * 100) : 0;

  const stats = [
    { label: "Nuevos leads", value: newLeads },
    { label: "Leads pendientes", value: pendingLeads },
    { label: "Consultas reservadas", value: upcomingAppointments },
    { label: "Proyectos activos", value: activeProjects },
    { label: "Facturas pendientes", value: pendingInvoices },
    { label: "Conversión comercial", value: `${conversionRate}%` },
  ];

  return (
    <AdminShell userName={session.user.name} role={session.user.role}>
      <h1 className="text-2xl">Dashboard</h1>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {stats.map((s) => (
          <div key={s.label} className="rounded-sm border border-border p-4">
            <p className="text-xs text-text-muted">{s.label}</p>
            <p className="mt-1 text-2xl">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-lg">Evolución mensual de solicitudes</h2>
          <div className="mt-4">
            <BarChart data={Array.from(monthly.entries()).map(([label, value]) => ({ label, value }))} />
          </div>
        </div>
        <div>
          <h2 className="text-lg">Fuentes de captación</h2>
          <div className="mt-4">
            <BarChart data={Array.from(bySource.entries()).map(([label, value]) => ({ label, value }))} />
          </div>
        </div>
        <div>
          <h2 className="text-lg">Distribución por presupuesto</h2>
          <div className="mt-4">
            <BarChart data={Array.from(byBudget.entries()).map(([label, value]) => ({ label, value }))} />
          </div>
        </div>
        <div>
          <h2 className="text-lg">Próximos hitos</h2>
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            {upcomingMilestones.map((m) => (
              <li key={m.id} className="flex items-center justify-between border-b border-border pb-2">
                <span>
                  {m.title} <span className="text-text-muted">· {m.project.name}</span>
                </span>
                <span className="text-text-muted">{m.dueDate ? formatDate(m.dueDate) : "—"}</span>
              </li>
            ))}
            {upcomingMilestones.length === 0 ? (
              <li className="text-text-muted">No hay hitos pendientes.</li>
            ) : null}
          </ul>
        </div>
      </div>
    </AdminShell>
  );
}
