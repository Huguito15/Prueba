import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { requireStaffSession } from "@/modules/admin/guard";
import { AdminShell } from "@/components/admin/admin-shell";
import { AppointmentStatusSelect } from "@/components/admin/appointment-status-select";
import { consultationTypes } from "@/lib/business";
import { formatDate, formatCurrencyEUR } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Citas",
  robots: { index: false, follow: false },
};

export default async function AdminAppointmentsPage() {
  const session = await requireStaffSession();

  const appointments = await prisma.appointment.findMany({
    orderBy: { date: "desc" },
    include: { payment: true },
    take: 100,
  });

  return (
    <AdminShell userName={session.user.name} role={session.user.role}>
      <h1 className="text-2xl">Citas</h1>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border text-text-muted">
              <th className="py-2 font-medium">Referencia</th>
              <th className="py-2 font-medium">Cliente</th>
              <th className="py-2 font-medium">Tipo</th>
              <th className="py-2 font-medium">Fecha</th>
              <th className="py-2 font-medium">Importe</th>
              <th className="py-2 font-medium">Pago</th>
              <th className="py-2 font-medium">Estado</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a) => (
              <tr key={a.id} className="border-b border-border">
                <td className="py-3">{a.reference}</td>
                <td className="py-3 text-text-muted">{a.firstName} {a.lastName}</td>
                <td className="py-3 text-text-muted">
                  {consultationTypes.find((c) => c.slug === a.consultType)?.name ?? a.consultType}
                </td>
                <td className="py-3 text-text-muted">{formatDate(a.date)} · {a.time}</td>
                <td className="py-3 text-text-muted">{formatCurrencyEUR(a.price)}</td>
                <td className="py-3 text-text-muted">{a.payment?.status ?? "—"}</td>
                <td className="py-3">
                  <AppointmentStatusSelect id={a.id} status={a.status} />
                </td>
              </tr>
            ))}
            {appointments.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-8 text-center text-text-muted">
                  Todavía no hay citas reservadas.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
