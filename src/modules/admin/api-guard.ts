import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function requireStaffApi() {
  const session = await auth();
  if (!session?.user || session.user.role === "CLIENT") {
    return {
      ok: false as const,
      response: NextResponse.json({ error: "No autorizado." }, { status: 403 }),
    };
  }
  return { ok: true as const, session };
}

export async function requireAdminApi() {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    return {
      ok: false as const,
      response: NextResponse.json({ error: "Solo un administrador puede realizar esta acción." }, { status: 403 }),
    };
  }
  return { ok: true as const, session };
}
