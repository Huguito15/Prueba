import { requireStaffApi } from "@/modules/admin/api-guard";
import { prisma } from "@/lib/db";

function csvEscape(value: string | number | null | undefined) {
  const str = String(value ?? "");
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export async function GET() {
  const guard = await requireStaffApi();
  if (!guard.ok) return guard.response;

  const leads = await prisma.lead.findMany({ orderBy: { createdAt: "desc" } });

  const header = [
    "Referencia",
    "Estado",
    "Nombre",
    "Apellidos",
    "Correo",
    "Teléfono",
    "Tipo de proyecto",
    "Ciudad",
    "Rango de inversión",
    "Fecha",
  ];

  const rows = leads.map((l) =>
    [
      l.reference,
      l.status,
      l.firstName,
      l.lastName,
      l.email,
      l.phone,
      l.projectType,
      l.city,
      l.budgetRange,
      l.createdAt.toISOString(),
    ]
      .map(csvEscape)
      .join(",")
  );

  const csv = [header.join(","), ...rows].join("\n");

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="leads.csv"`,
    },
  });
}
