import { Resend } from "resend";
import type { EmailContent } from "./templates";
import { recordDevEmail } from "./dev-store";

const FROM = process.env.EMAIL_FROM ?? "AUREA Habitat <hola@aureahabitat.es>";

/**
 * Adaptador de envío de correo. Si existe RESEND_API_KEY, se envía
 * realmente a través de Resend. En caso contrario (modo de
 * demostración), el correo se registra en consola y en un almacén en
 * memoria consultable en /admin/dev/emails durante el desarrollo.
 */
export async function sendEmail(to: string, content: EmailContent) {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    // eslint-disable-next-line no-console
    console.info(`[email:demo] Para: ${to} — Asunto: ${content.subject}`);
    recordDevEmail(to, content);
    return { ok: true, mode: "demo" as const };
  }

  const resend = new Resend(apiKey);
  const result = await resend.emails.send({
    from: FROM,
    to,
    subject: content.subject,
    html: content.html,
    text: content.text,
  });

  recordDevEmail(to, content);
  return { ok: !result.error, mode: "live" as const };
}
