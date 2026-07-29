import { test, expect } from "@playwright/test";

test.describe("Estimador de inversión", () => {
  test("calcula un rango orientativo y permite continuar hacia el siguiente paso", async ({ page }) => {
    await page.goto("/estimador");

    await page.getByLabel("Superficie aproximada (m²)").fill("120");
    await page.getByRole("button", { name: "Calcular inversión orientativa" }).click();

    await expect(page.getByText("Resultado orientativo")).toBeVisible();
    await expect(page.getByText(/no constituye un presupuesto/i)).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Continuar con el cuestionario completo|Reservar una consulta inicial/ })
    ).toBeVisible();
  });
});
