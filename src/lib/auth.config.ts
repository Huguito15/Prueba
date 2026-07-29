import type { NextAuthConfig } from "next-auth";
import type { UserRole } from "@/lib/enums";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name: string;
      email: string;
      role: UserRole;
      clientId?: string | null;
    };
  }
  interface User {
    role: UserRole;
    clientId?: string | null;
  }
}

declare module "@auth/core/jwt" {
  interface JWT {
    role: UserRole;
    clientId?: string | null;
    uid: string;
  }
}

/**
 * Configuración compatible con Edge Runtime (sin Prisma ni bcrypt), usada
 * por el middleware para leer la sesión. La configuración completa con el
 * proveedor Credentials vive en `auth.ts` y se usa en route handlers y
 * Server Components (entorno Node).
 */
export const authConfig = {
  pages: { signIn: "/portal/login" },
  session: { strategy: "jwt", maxAge: 60 * 60 * 8 },
  trustHost: true,
  providers: [],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.uid = user.id as string;
        token.role = user.role;
        token.clientId = user.clientId ?? null;
      }
      return token;
    },
    async session({ session, token }) {
      session.user.id = token.uid;
      session.user.role = token.role;
      session.user.clientId = token.clientId ?? null;
      return session;
    },
  },
} satisfies NextAuthConfig;
