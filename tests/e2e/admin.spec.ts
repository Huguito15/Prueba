import { test, expect } from "@playwright/test";

async function loginAsAdmin(page: import("@playwright/test").Page) {
  await page.goto("/portal/login");
  await page.getByLabel(/^Correo electrónico/).fill("admin@aureahabitat.local");
  await page.getByLabel(/^Contraseña/).fill("DemoAdmin2026!");
  await page.getByRole("button", { name: "Acceder" }).click();
  await expect(page).toHaveURL(/\/admin$/);
}

test.describe("Panel de administración", () => {
  test("el administrador accede al dashboard con datos reales", async ({ page }) => {
    await loginAsAdmin(page);
    await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
    await expect(page.getByText("Nuevos leads")).toBeVisible();
  });

  test("el administrador puede cambiar el estado de un lead", async ({ page }) => {
    await loginAsAdmin(page);
    await page.goto("/admin/leads");
    await expect(page.getByRole("heading", { name: "Leads" })).toBeVisible();

    const firstRow = page.locator("tbody tr").first();
    const select = firstRow.locator("select");
    await select.selectOption("CONTACTADO");

    await page.waitForTimeout(500);
    await expect(select).toHaveValue("CONTACTADO");
  });
});
