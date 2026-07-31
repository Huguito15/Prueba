import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { requireStaffSession } from "@/modules/admin/guard";
import { AdminShell } from "@/components/admin/admin-shell";
import { SettingsManager } from "@/components/admin/settings-manager";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Configuración",
  robots: { index: false, follow: false },
};

export default async function AdminSettingsPage() {
  const session = await requireStaffSession();

  const [settings, auditLogs] = await Promise.all([
    prisma.siteSetting.findMany({ orderBy: { key: "asc" } }),
    prisma.auditLog.findMany({
      orderBy: { createdAt: "desc" },
      take: 30,
      include: { actor: true },
    }),
  ]);

  return (
    <AdminShell userName={session.user.name} role={session.user.role}>
      <h1 className="text-2xl">Configuración</h1>

      <section className="mt-6">
        <h2 className="text-lg">Ajustes generales</h2>
        <div className="mt-3">
          <SettingsManager settings={settings} />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-lg">Registro de actividad</h2>
        <ul className="mt-3 flex flex-col gap-2 text-xs text-text-muted">
          {auditLogs.map((log) => (
            <li key={log.id} className="border-b border-border pb-2">
              <span className="font-medium text-foreground">{log.action}</span> · {log.entity}
              {log.detail ? ` · ${log.detail}` : ""} — {log.actor?.name ?? "Sistema"} · {formatDate(log.createdAt)}
            </li>
          ))}
          {auditLogs.length === 0 ? <li>Todavía no hay actividad registrada.</li> : null}
        </ul>
      </section>
    </AdminShell>
  );
}
