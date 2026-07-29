import { getLocale } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import { auth } from "@/lib/auth";
import { canAccessAdmin } from "@/modules/auth/permissions";

/**
 * El middleware ya protege /admin/* frente a usuarios sin sesión o con
 * rol CLIENT, pero cada página server-side vuelve a comprobarlo aquí
 * como segunda barrera defensiva (evita depender de una única capa de
 * seguridad) y expone la sesión tipada a la página.
 */
export async function requireStaffSession() {
  const session = await auth();
  if (!session?.user || !canAccessAdmin(session.user.role)) {
    const locale = await getLocale();
    redirect({ href: "/portal/login", locale });
  }
  return session!;
}
