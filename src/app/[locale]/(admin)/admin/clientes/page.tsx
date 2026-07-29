import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { requireStaffSession } from "@/modules/admin/guard";
import { AdminShell } from "@/components/admin/admin-shell";
import { CreateClientForm } from "@/components/admin/create-client-form";
import { Link } from "@/i18n/navigation";

export const metadata: Metadata = {
  title: "Clientes",
  robots: { index: false, follow: false },
};

export default async function AdminClientsPage() {
  const session = await requireStaffSession();

  const clients = await prisma.client.findMany({
    include: { user: true, projects: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <AdminShell userName={session.user.name} role={session.user.role}>
      <h1 className="text-2xl">Clientes</h1>

      <div className="mt-6">
        <CreateClientForm />
      </div>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border text-text-muted">
              <th className="py-2 font-medium">Nombre</th>
              <th className="py-2 font-medium">Correo</th>
              <th className="py-2 font-medium">Teléfono</th>
              <th className="py-2 font-medium">Proyectos</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client) => (
              <tr key={client.id} className="border-b border-border">
                <td className="py-3">{client.user.name}</td>
                <td className="py-3 text-text-muted">{client.user.email}</td>
                <td className="py-3 text-text-muted">{client.phone ?? "—"}</td>
                <td className="py-3">
                  {client.projects.length === 0 ? (
                    <span className="text-text-muted">Sin proyectos</span>
                  ) : (
                    <div className="flex flex-col gap-1">
                      {client.projects.map((p) => (
                        <Link key={p.id} href={`/admin/proyectos/${p.id}`} className="text-terracotta-deep underline">
                          {p.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
