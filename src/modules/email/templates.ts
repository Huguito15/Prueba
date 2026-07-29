import { business } from "@/lib/business";

export interface EmailContent {
  subject: string;
  html: string;
  text: string;
}

function layout(title: string, bodyHtml: string, bodyText: string): EmailContent {
  return {
    subject: title,
    html: `<!doctype html>
<html lang="es">
  <body style="margin:0;padding:0;background:#FBF9F5;font-family:Georgia,serif;color:#20211F;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FBF9F5;padding:32px 0;">
      <tr>
        <td align="center">
          <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="background:#FFFFFF;border:1px solid #DDD7CE;">
            <tr>
              <td style="background:#20211F;padding:24px 32px;">
                <span style="color:#FBF9F5;font-size:20px;letter-spacing:0.05em;">AUREA Habitat</span>
              </td>
            </tr>
            <tr>
              <td style="padding:32px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#20211F;">
                ${bodyHtml}
              </td>
            </tr>
            <tr>
              <td style="padding:24px 32px;border-top:1px solid #DDD7CE;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#676761;">
                ${business.name} · ${business.offices[0].address}, ${business.offices[0].city} ·
                ${business.phone} · ${business.emailGeneral}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`,
    text: `${title}\n\n${bodyText}\n\n---\n${business.name}\n${business.phone} · ${business.emailGeneral}`,
  };
}

export function leadConfirmationEmail(params: { firstName: string; reference: string }) {
  return layout(
    "Hemos recibido tu solicitud",
    `<p>Hola ${params.firstName},</p>
     <p>Gracias por contarnos tu proyecto. Hemos registrado tu solicitud con la referencia <strong>${params.reference}</strong>.</p>
     <p>${"Te responderemos en un plazo máximo de dos días laborables."}</p>
     <p>Un saludo,<br/>El equipo de AUREA Habitat</p>`,
    `Hola ${params.firstName},\n\nGracias por contarnos tu proyecto. Referencia: ${params.reference}.\nTe responderemos en un plazo máximo de dos días laborables.`
  );
}

export function newLeadInternalEmail(params: {
  reference: string;
  projectType: string;
  city: string;
  budgetRange: string;
  fullName: string;
}) {
  return layout(
    `Nuevo lead: ${params.reference}`,
    `<p>Nueva solicitud recibida.</p>
     <ul>
       <li>Referencia: ${params.reference}</li>
       <li>Nombre: ${params.fullName}</li>
       <li>Tipo de proyecto: ${params.projectType}</li>
       <li>Ubicación: ${params.city}</li>
       <li>Rango de inversión: ${params.budgetRange}</li>
     </ul>`,
    `Nueva solicitud: ${params.reference} — ${params.fullName} — ${params.projectType} — ${params.city} — ${params.budgetRange}`
  );
}

export function appointmentConfirmationEmail(params: {
  firstName: string;
  reference: string;
  date: string;
  time: string;
  consultTypeName: string;
  manageUrl: string;
}) {
  return layout(
    "Confirmación de tu consulta",
    `<p>Hola ${params.firstName},</p>
     <p>Tu ${params.consultTypeName} ha quedado confirmada para el <strong>${params.date} a las ${params.time}</strong>.</p>
     <p>Referencia: ${params.reference}</p>
     <p>Si necesitas cancelar o reprogramar, puedes hacerlo desde este enlace seguro: <a href="${params.manageUrl}">${params.manageUrl}</a></p>`,
    `Tu ${params.consultTypeName} ha quedado confirmada para el ${params.date} a las ${params.time}. Referencia: ${params.reference}. Gestionar: ${params.manageUrl}`
  );
}

export function appointmentCancellationEmail(params: { firstName: string; reference: string }) {
  return layout(
    "Tu consulta ha sido cancelada",
    `<p>Hola ${params.firstName},</p>
     <p>Confirmamos la cancelación de tu consulta con referencia ${params.reference}. Puedes reservar una nueva cita cuando lo necesites.</p>`,
    `Tu consulta ${params.reference} ha sido cancelada.`
  );
}

export function appointmentRescheduledEmail(params: {
  firstName: string;
  reference: string;
  date: string;
  time: string;
}) {
  return layout(
    "Tu consulta ha sido reprogramada",
    `<p>Hola ${params.firstName},</p>
     <p>Tu consulta con referencia ${params.reference} ha sido reprogramada al <strong>${params.date} a las ${params.time}</strong>.</p>`,
    `Tu consulta ${params.reference} ha sido reprogramada al ${params.date} a las ${params.time}.`
  );
}

export function appointmentReminderEmail(params: {
  firstName: string;
  date: string;
  time: string;
  consultTypeName: string;
}) {
  return layout(
    "Recordatorio de tu consulta",
    `<p>Hola ${params.firstName},</p>
     <p>Te recordamos tu ${params.consultTypeName} mañana ${params.date} a las ${params.time}.</p>`,
    `Recordatorio: ${params.consultTypeName} el ${params.date} a las ${params.time}.`
  );
}

export function passwordResetEmail(params: { firstName: string; resetUrl: string }) {
  return layout(
    "Recupera tu contraseña",
    `<p>Hola ${params.firstName},</p>
     <p>Hemos recibido una solicitud para restablecer tu contraseña. Este enlace caduca en 1 hora:</p>
     <p><a href="${params.resetUrl}">${params.resetUrl}</a></p>
     <p>Si no has solicitado este cambio, puedes ignorar este correo.</p>`,
    `Restablece tu contraseña: ${params.resetUrl} (caduca en 1 hora)`
  );
}

export function portalInvitationEmail(params: { firstName: string; loginUrl: string }) {
  return layout(
    "Acceso a tu portal de cliente",
    `<p>Hola ${params.firstName},</p>
     <p>Ya puedes acceder al seguimiento de tu proyecto desde el portal de cliente:</p>
     <p><a href="${params.loginUrl}">${params.loginUrl}</a></p>`,
    `Accede a tu portal: ${params.loginUrl}`
  );
}

export function newDocumentEmail(params: { firstName: string; documentName: string; projectName: string }) {
  return layout(
    "Nuevo documento disponible",
    `<p>Hola ${params.firstName},</p>
     <p>Se ha añadido un nuevo documento a tu proyecto <strong>${params.projectName}</strong>: ${params.documentName}.</p>`,
    `Nuevo documento en ${params.projectName}: ${params.documentName}`
  );
}

export function newMessageEmail(params: { firstName: string; projectName: string }) {
  return layout(
    "Tienes un nuevo mensaje",
    `<p>Hola ${params.firstName},</p>
     <p>Has recibido un nuevo mensaje sobre tu proyecto <strong>${params.projectName}</strong> en el portal de cliente.</p>`,
    `Nuevo mensaje sobre ${params.projectName}`
  );
}

export function approvalRequestEmail(params: { firstName: string; title: string; projectName: string }) {
  return layout(
    "Necesitamos tu aprobación",
    `<p>Hola ${params.firstName},</p>
     <p>Tienes una decisión pendiente de aprobar en tu proyecto <strong>${params.projectName}</strong>: ${params.title}.</p>`,
    `Aprobación pendiente en ${params.projectName}: ${params.title}`
  );
}

export function invoiceAvailableEmail(params: { firstName: string; invoiceNumber: string; amount: string }) {
  return layout(
    "Nueva factura disponible",
    `<p>Hola ${params.firstName},</p>
     <p>La factura ${params.invoiceNumber} por importe de ${params.amount} ya está disponible en tu portal de cliente.</p>`,
    `Factura ${params.invoiceNumber} disponible: ${params.amount}`
  );
}
