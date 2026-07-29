import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { requireStaffSession } from "@/modules/admin/guard";
import { AdminShell } from "@/components/admin/admin-shell";
import { CreateProjectForm } from "@/components/admin/create-project-form";

export const metadata: Metadata = {
  title: "Nuevo proyecto",
  robots: { index: false, follow: false },
};

export default async function NewProjectPage() {
  const session = await requireStaffSession();

  const [clients, managers] = await Promise.all([
    prisma.client.findMany({ include: { user: true } }),
    prisma.user.findMany({ where: { role: { in: ["ADMIN", "MANAGER"] } } }),
  ]);

  return (
    <AdminShell userName={session.user.name} role={session.user.role}>
      <h1 className="text-2xl">Nuevo proyecto</h1>
      <p className="mt-2 text-sm text-text-muted">
        Se crearán automáticamente las diez fases estándar del proceso, listas
        para actualizar su estado desde la ficha del proyecto.
      </p>
      <div className="mt-8">
        <CreateProjectForm
          clients={clients.map((c) => ({ id: c.id, name: c.user.name }))}
          managers={managers.map((m) => ({ id: m.id, name: m.name }))}
        />
      </div>
    </AdminShell>
  );
}
