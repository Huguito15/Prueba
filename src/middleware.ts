import NextAuth from "next-auth";
import createMiddleware from "next-intl/middleware";
import { routing } from "@/i18n/routing";
import { authConfig } from "@/lib/auth.config";
import { canAccessAdmin } from "@/modules/auth/permissions";

const intlMiddleware = createMiddleware(routing);
const { auth } = NextAuth(authConfig);

const LOCALE_PREFIX = /^\/(es|ca|en)(?=\/|$)/;

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const bare = pathname.replace(LOCALE_PREFIX, "") || "/";

  const isLoginPage = bare === "/portal/login";
  const isPortal = bare.startsWith("/portal") && !isLoginPage;
  const isAdmin = bare.startsWith("/admin");
  const session = req.auth;

  if ((isPortal || isAdmin) && !session?.user) {
    const localeMatch = pathname.match(LOCALE_PREFIX);
    const prefix = localeMatch ? localeMatch[0] : "";
    const loginUrl = new URL(`${prefix}/portal/login`, req.url);
    loginUrl.searchParams.set("next", pathname);
    return Response.redirect(loginUrl);
  }

  if (isAdmin && session?.user && !canAccessAdmin(session.user.role)) {
    const localeMatch = pathname.match(LOCALE_PREFIX);
    const prefix = localeMatch ? localeMatch[0] : "";
    return Response.redirect(new URL(`${prefix}/portal`, req.url));
  }

  if (isPortal && session?.user.role === "ADMIN") {
    // Los administradores usan el panel /admin, no el portal de cliente.
  }

  return intlMiddleware(req);
});

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
