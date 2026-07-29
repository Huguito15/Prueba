import { test, expect } from "@playwright/test";

test.describe("Cuestionario de captación", () => {
  test("se puede completar el cuestionario completo y llegar a la página de agradecimiento", async ({ page }) => {
    await page.goto("/cuestionario");
    // Cierra el banner de cookies para no tapar los botones de navegación.
    await page.getByRole("button", { name: "Aceptar todas" }).click();

    // Paso 1: tipo de proyecto
    await page.getByText("Reforma integral", { exact: true }).click();
    await page.getByRole("button", { name: "Continuar" }).click();

    // Paso 2: propiedad
    await page.getByText("Ya tengo la propiedad").click();
    await page.getByRole("button", { name: "Continuar" }).click();

    // Paso 3: ubicación
    await page.getByLabel("País").fill("España");
    await page.getByLabel("Provincia").fill("Barcelona");
    await page.getByLabel("Ciudad").fill("Barcelona");
    await page.getByLabel("Código postal").fill("08001");
    await page.getByRole("button", { name: "Continuar" }).click();

    // Paso 4: características
    await page.getByLabel("Tipo de inmueble").selectOption("piso");
    await page.getByLabel("Estado actual").selectOption("necesita-actualizacion");
    await page.getByLabel("Uso principal").selectOption("residencia-habitual");
    await page.getByRole("button", { name: "Continuar" }).click();

    // Paso 5: inversión
    await page.getByText("100.000–200.000 €").click();
    await page.getByRole("button", { name: "Continuar" }).click();

    // Paso 6: calendario
    await page.getByText("Entre tres y seis meses").click();
    await page.getByRole("button", { name: "Continuar" }).click();

    // Paso 7: necesidades
    await page
      .getByLabel(/Qué te gustaría cambiar/)
      .fill("Queremos abrir la cocina al salón y mejorar la iluminación natural de toda la vivienda.");
    await page.getByRole("button", { name: "Continuar" }).click();

    // Paso 8: archivos (opcional, se omite)
    await page.getByRole("button", { name: "Continuar" }).click();

    // Paso 9: datos personales
    await page.getByLabel(/^Nombre/).fill("Laura");
    await page.getByLabel(/^Apellidos/).fill("Ponce");
    await page.getByLabel(/^Correo electrónico/).fill(`laura.e2e.${Date.now()}@example.com`);
    await page.getByLabel(/^Teléfono/).fill("600111222");
    await page.getByLabel("Idioma preferido").selectOption("es");
    await page.getByLabel("Medio preferido de contacto").selectOption("email");
    await page.getByLabel("¿Cómo conociste el estudio?").selectOption("buscador");
    await page.getByRole("button", { name: "Continuar" }).click();

    // Paso 10: consentimiento y envío
    await page.getByLabel(/He leído y acepto/).check();
    await page.getByRole("button", { name: "Enviar solicitud" }).click();

    await expect(page).toHaveURL(/\/gracias/);
    await expect(page.getByRole("heading", { name: /Gracias por contarnos tu proyecto/i })).toBeVisible();
  });
});
