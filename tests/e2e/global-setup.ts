/**
 * En modo desarrollo, Next.js compila cada ruta bajo demanda la primera
 * vez que se solicita, lo que puede exceder los timeouts de Playwright
 * en la primera ejecución. Este setup "calienta" las rutas más pesadas
 * antes de que empiecen los tests.
 */
const ROUTES_TO_WARM = [
  "/",
  "/en",
  "/cuestionario",
  "/estimador",
  "/consulta",
  "/portal/login",
  "/proyectos/casa-llum",
  "/journal/cuanto-cuesta-reformar-piso-150-m2",
  "/esto-no-existe",
];

export default async function globalSetup() {
  const baseURL = "http://localhost:3000";
  for (const route of ROUTES_TO_WARM) {
    try {
      await fetch(`${baseURL}${route}`, { signal: AbortSignal.timeout(30_000) });
    } catch {
      // Si el warm-up falla, los propios tests fallarán con un mensaje claro.
    }
  }
}
