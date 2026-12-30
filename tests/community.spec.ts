import { expect, test } from "./accepted-market";

test("los filtros se pueden quitar y la tarifa elegida pasa al perfil", async ({ page }) => {
  await page.goto("/explorar?ciudad=gdl&categoria=videollamadas&min=200&max=260");
  await page.getByRole("button", { name: "Quitar filtro Hasta $260" }).click();
  await expect(page).not.toHaveURL(/max=/);
  await page.getByRole("link", { name: "Nina, 29" }).click();
  await expect(page.getByRole("combobox", { name: "Experiencia", exact: true })).toHaveValue("video");
  await expect(page.getByRole("combobox", { name: "Duración", exact: true })).toHaveValue("60");
  const booking = page.getByRole("region", { name: "Solicita un plan" });
  await expect(booking.getByText("$250 MXN", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Elegir Hablemos de fotografía 60 min · $250 MXN" })).toBeVisible();
  await page.getByRole("link", { name: "Volver a explorar" }).click();
  await expect(page).toHaveURL(/ciudad=gdl&categoria=videollamadas&min=200/);
});

test("el panel de filtros avisa de precios incompatibles antes de cambiar la URL", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/explorar");
  await page.getByRole("button", { name: "Filtros" }).click();
  const modal = page.getByRole("dialog");
  await modal.getByLabel("Mínimo").fill("850");
  await modal.getByLabel("Máximo").fill("400");
  await modal.getByRole("button", { name: "Aplicar filtros" }).click();
  await expect(modal.getByRole("alert")).toContainText("precio máximo");
  await expect(page).toHaveURL(/explorar$/);
  await modal.getByLabel("Mínimo").fill("300");
  await modal.getByRole("button", { name: "Aplicar filtros" }).click();
  await expect(page).toHaveURL(/min=300&max=400/);
});

test("directorio móvil, búsqueda, fecha, privacidad y persistencia de mensajes", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/mensajes");
  await page.getByLabel("Buscar conversación").fill("mariana");
  const directory = page.getByRole("navigation", { name: "Conversaciones" });
  await directory.getByRole("link", { name: /Mariana/ }).click();
  await expect(directory).toBeHidden();
  await expect(page.locator("main img")).toHaveCount(0);
  await page.getByRole("textbox", { name: "Mensaje", exact: true }).fill("¿Vamos al museo?");
  await page.getByRole("button", { name: "Guardar mensaje" }).click();
  await expect(page.locator(".own-message time")).toHaveAttribute("datetime", /T/);
  await page.getByRole("button", { name: "Solicitar acceso" }).click();
  await page.getByRole("link", { name: "Volver a mensajes" }).click();
  await expect(directory).toBeVisible();
  await page.getByLabel("Buscar conversación").fill("museo");
  await directory.getByRole("link", { name: /Mariana/ }).click();
  await expect(page).toHaveURL(/mensajes\?perfil=mariana$/);
  await expect(page.getByText("Solicitud guardada")).toBeVisible();
  await page.reload();
  await expect(page.getByText("Solicitud guardada")).toBeVisible();
  await expect(page.locator(".own-message")).toContainText("museo");
  await page.getByRole("button", { name: "Bloquear", exact: true }).click();
  await expect(page.getByRole("textbox", { name: "Mensaje", exact: true })).toHaveCount(0);
  await expect(page.locator("main img")).toHaveCount(0);
});

test("una solicitud se puede consultar y cancelar desde Mis reservaciones", async ({ page }) => {
  await page.goto("/perfil/valeria");
  await page.locator(".date-suggestions button").first().click();
  await page.getByLabel("Horario (Centro de México)").selectOption({ index: 1 });
  await expect(page.locator(".booking-warning")).toContainText("No habrá cobro");
  await page.getByRole("button", { name: "Guardar solicitud" }).click();
  await page.getByRole("link", { name: "Mis reservaciones" }).click();
  await expect(page.getByRole("article")).toContainText("Café y buena charla");
  await page.getByRole("button", { name: "Cancelar solicitud" }).click();
  await expect(page.getByRole("article")).toHaveCount(0);
  await page.getByRole("link", { name: "Canceladas" }).click();
  await expect(page.getByRole("article")).toContainText("Valeria");
  await page.goto("/perfil/valeria");
  await expect(page.getByText("Solicitudes guardadas")).toHaveCount(0);
});

test("Mi cuenta permite editar tarifas y privacidad sin guardar el perfil al recargar", async ({ page }) => {
  await page.goto("/iniciar-sesion?continuar=/mi-cuenta");
  await page.getByRole("button", { name: "Sol Acompañante" }).click();
  await page.getByRole("button", { name: "Iniciar sesión" }).click();
  const settings = page.getByRole("navigation", { name: "Ajustes personales" });
  await settings.getByText("Experiencias y tarifas").click();
  await page.getByLabel("Precio (MXN)").fill("490");
  await page.getByRole("button", { name: "Guardar cambios" }).click();
  await expect(page.getByRole("main").getByRole("status")).toContainText("Cambios guardados");
  await settings.getByText("Privacidad").click();
  await page.getByRole("radio", { name: /Protegido/ }).check();
  await page.getByRole("button", { name: "Guardar cambios" }).click();
  await settings.getByText("Experiencias y tarifas").click();
  await expect(page.getByLabel("Precio (MXN)")).toHaveValue("490");
  await settings.getByText("Privacidad").click();
  await expect(page.getByRole("radio", { name: /Protegido/ })).toBeChecked();
  await page.reload();
  await expect(page.getByRole("radio", { name: /Privado/ })).toBeChecked();
  await settings.getByText("Seguridad").click();
  await expect(page.getByText(/Tu identidad aún no está verificada/)).toBeVisible();
});

for (const width of [360, 768, 1440]) {
  test("navegación y áreas personales a " + width + " px", async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    for (const path of ["/mensajes", "/mensajes?perfil=mariana", "/reservaciones", "/mi-cuenta"]) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready.then(() => true));
      expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(width);
      const bottom = page.getByRole("navigation", { name: "Navegación móvil" });
      if (width < 970) await expect(bottom.getByRole("link")).toHaveCount(5);
      else await expect(bottom).toHaveCount(0);
    }
  });
}
