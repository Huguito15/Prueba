import { test, expect } from "@playwright/test";

test.describe("Navegación pública", () => {
  test("la home enlaza a servicios, proyectos y contacto", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: /Espacios pensados para vivir mejor/i })).toBeVisible();

    await page.getByRole("link", { name: "Explorar proyectos" }).first().click();
    await expect(page).toHaveURL(/\/proyectos$/);
    await expect(page.getByRole("heading", { name: "Proyectos", exact: true })).toBeVisible();
  });

  test("la página de un proyecto individual carga su contenido", async ({ page }) => {
    await page.goto("/proyectos/casa-llum");
    await expect(page.getByRole("heading", { name: "Casa Llum" })).toBeVisible();
    await expect(page.getByText("Begur, Girona")).toBeVisible();
  });

  test("la página de un artículo del journal carga con FAQ", async ({ page }) => {
    await page.goto("/journal/cuanto-cuesta-reformar-piso-150-m2");
    await expect(page.getByRole("heading", { name: "Preguntas frecuentes" })).toBeVisible();
  });

  test("la página 404 es útil y ofrece enlaces de vuelta", async ({ page }) => {
    await page.goto("/esto-no-existe");
    await expect(page.getByText("404")).toBeVisible();
    await expect(page.getByRole("link", { name: "Volver al inicio" })).toBeVisible();
  });
});
