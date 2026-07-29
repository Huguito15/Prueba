import { test, expect } from "@playwright/test";

test.describe("Reserva de consulta en modo demo", () => {
  test("se puede reservar una consulta completa hasta la confirmación", async ({ page }) => {
    await page.goto("/consulta");
    await page.getByRole("button", { name: "Aceptar todas" }).click();

    await page.getByRole("button", { name: /Consulta online/ }).click();

    // Selecciona el primer hueco disponible que aparezca.
    const firstSlot = page.locator("button").filter({ hasText: /^\d{2}:\d{2}$/ }).first();
    await expect(firstSlot).toBeVisible({ timeout: 10_000 });
    await firstSlot.click();

    // Los campos obligatorios muestran un asterisco visual dentro de la
    // etiqueta, por lo que se usa un prefijo en lugar de una coincidencia
    // exacta para no depender de ese detalle visual.
    await page.getByLabel(/^Nombre/).fill("Laura");
    await page.getByLabel(/^Apellidos/).fill("Ponce");
    await page.getByLabel(/^Correo electrónico/).fill(`laura.booking.${Date.now()}@example.com`);
    await page.getByLabel(/^Teléfono/).fill("600111222");
    await page.getByRole("button", { name: "Continuar al resumen" }).click();

    await expect(page.getByText("Modo de demostración")).toBeVisible();
    await page.getByRole("button", { name: "Confirmar y reservar" }).click();

    await expect(page.getByRole("heading", { name: "Consulta confirmada" })).toBeVisible({ timeout: 10_000 });
    await expect(page.getByText(/Referencia CITA-/)).toBeVisible();
  });
});
