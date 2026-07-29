import { test, expect } from "@playwright/test";

test.describe("Autenticación y portal de cliente", () => {
  test("una ruta privada redirige a login si no hay sesión", async ({ page }) => {
    await page.goto("/portal");
    await expect(page).toHaveURL(/\/portal\/login/);
  });

  test("el cliente demo puede iniciar sesión y ver su proyecto real", async ({ page }) => {
    await page.goto("/portal/login");
    await page.getByLabel(/^Correo electrónico/).fill("cliente@aureahabitat.local");
    await page.getByLabel(/^Contraseña/).fill("DemoCliente2026!");
    await page.getByRole("button", { name: "Acceder" }).click();

    await expect(page).toHaveURL(/\/portal$/);
    await expect(page.getByText("Reforma Ático Balmes")).toBeVisible();
  });

  test("un cliente no puede acceder al panel de administración", async ({ page }) => {
    await page.goto("/portal/login");
    await page.getByLabel(/^Correo electrónico/).fill("cliente@aureahabitat.local");
    await page.getByLabel(/^Contraseña/).fill("DemoCliente2026!");
    await page.getByRole("button", { name: "Acceder" }).click();
    await expect(page).toHaveURL(/\/portal$/);

    await page.goto("/admin");
    await expect(page).not.toHaveURL(/\/admin$/);
  });
});
