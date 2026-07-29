import { test, expect } from "@playwright/test";

test.describe("Cambio de idioma", () => {
  test("cambiar a inglés actualiza la URL y el contenido de interfaz", async ({ page }) => {
    await page.goto("/");
    await page.getByLabel("Idioma").selectOption("en");
    await expect(page).toHaveURL(/\/en(\/)?$/);
    await expect(page.getByRole("link", { name: "Tell us about your project" }).first()).toBeVisible();
  });
});
