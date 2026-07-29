import { notFound } from "next/navigation";

/**
 * Ruta comodín: cualquier ruta bajo un locale válido que no coincida con
 * ninguna página existente llega aquí y dispara explícitamente notFound(),
 * lo que activa el `not-found.tsx` propio de `[locale]` (con cabecera,
 * pie de página y enlaces útiles) en lugar del 404 genérico de Next.js,
 * que solo se usaría si ninguna ruta coincidiera en absoluto.
 */
export default function CatchAllNotFound() {
  notFound();
}
