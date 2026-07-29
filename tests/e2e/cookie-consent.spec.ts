import { test, expect } from "@playwright/test";

test.describe("Consentimiento de cookies", () => {
  test("el banner aparece, se puede aceptar y la preferencia persiste tras recargar", async ({ page }) => {
    await page.goto("/");
    const banner = page.getByRole("dialog", { name: /privacidad/i });
    await expect(banner).toBeVisible();

    await banner.getByRole("button", { name: "Aceptar todas" }).click();
    await expect(banner).toBeHidden();

    await page.reload();
    await expect(page.getByRole("dialog", { name: /privacidad/i })).toBeHidden();
  });
});
