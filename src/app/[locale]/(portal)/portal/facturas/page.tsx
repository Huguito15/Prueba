import type { Metadata } from "next";
import { auth } from "@/lib/auth";
import { PortalShell } from "@/components/portal/portal-shell";
import { DownloadLink } from "@/components/portal/download-link";
import { getClientInvoices } from "@/modules/portal/data";
import { formatCurrencyEUR, formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Facturas",
  robots: { index: false, follow: false },
};

const STATUS_LABELS: Record<string, string> = {
  PENDING: "Pendiente",
  PAID: "Pagada",
  OVERDUE: "Vencida",
};

export default async function PortalInvoicesPage() {
  const session = await auth();
  const invoices = session?.user.clientId
    ? await getClientInvoices(session.user.clientId)
    : [];

  return (
    <PortalShell userName={session?.user.name ?? ""}>
      <h1 className="text-3xl">Facturas</h1>
      {invoices.length === 0 ? (
        <p className="mt-8 text-text-muted">No tienes facturas todavía.</p>
      ) : (
        <table className="mt-8 w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border text-text-muted">
              <th className="py-2 font-medium">Número</th>
              <th className="py-2 font-medium">Proyecto</th>
              <th className="py-2 font-medium">Importe</th>
              <th className="py-2 font-medium">Estado</th>
              <th className="py-2 font-medium">Vencimiento</th>
              <th className="py-2 font-medium sr-only">Descargar</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <tr key={invoice.id} className="border-b border-border">
                <td className="py-3">{invoice.number}</td>
                <td className="py-3 text-text-muted">{invoice.project.name}</td>
                <td className="py-3">{formatCurrencyEUR(invoice.amount)}</td>
                <td className="py-3">
                  <span
                    className={
                      invoice.status === "PAID"
                        ? "text-olive"
                        : invoice.status === "OVERDUE"
                          ? "text-terracotta-deep"
                          : "text-text-muted"
                    }
                  >
                    {STATUS_LABELS[invoice.status] ?? invoice.status}
                  </span>
                </td>
                <td className="py-3 text-text-muted">{formatDate(invoice.dueAt)}</td>
                <td className="py-3 text-right">
                  {invoice.fileUrl ? (
                    <DownloadLink href={invoice.fileUrl} name={invoice.number}>
                      Descargar
                    </DownloadLink>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </PortalShell>
  );
}
