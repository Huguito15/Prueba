import type { Metadata } from "next";
import { requireStaffSession } from "@/modules/admin/guard";
import { AdminShell } from "@/components/admin/admin-shell";
import { getDevEmails } from "@/modules/email/dev-store";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Correos (previsualización dev)",
  robots: { index: false, follow: false },
};

export default async function AdminDevEmailsPage() {
  const session = await requireStaffSession();
  const emails = getDevEmails();

  return (
    <AdminShell userName={session.user.name} role={session.user.role}>
      <h1 className="text-2xl">Previsualización de correos (desarrollo)</h1>
      <p className="mt-2 text-sm text-text-muted">
        Esta vista muestra los correos registrados por el adaptador de
        demostración cuando no hay <code>RESEND_API_KEY</code> configurada.
        Solo tiene sentido en desarrollo: en producción con una clave real,
        los correos se envían de verdad y no aparecen aquí.
      </p>

      {emails.length === 0 ? (
        <p className="mt-8 text-text-muted">
          Todavía no se ha registrado ningún correo en esta sesión del servidor.
        </p>
      ) : (
        <div className="mt-8 flex flex-col gap-6">
          {emails.map((email) => (
            <details key={email.id} className="rounded-sm border border-border p-4">
              <summary className="cursor-pointer text-sm">
                <strong>{email.subject}</strong> — para {email.to} ·{" "}
                {formatDate(email.sentAt)}
              </summary>
              <iframe
                title={email.subject}
                srcDoc={email.html}
                className="mt-4 h-96 w-full rounded-sm border border-border bg-white"
              />
            </details>
          ))}
        </div>
      )}
    </AdminShell>
  );
}
