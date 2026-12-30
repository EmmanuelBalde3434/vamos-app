import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { ACCESS_COOKIE, TERMS_VERSION } from "../src/domain/access";

function age(page: Page) { return page.getByRole("checkbox", { name: /Confirmo que tengo 18 años/ }); }
function terms(page: Page) { return page.getByRole("checkbox", { name: /He leído y acepto los términos/ }); }
function enter(page: Page) { return page.getByRole("button", { name: "Continuar a ¿Vamos?" }); }

async function accept(page: Page) {
  await age(page).check();
  await terms(page).check();
  await enter(page).click();
}

test("la primera solicitud redirige antes de entregar una página del marketplace", async ({ request, page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  for (const route of ["/", "/explorar", "/perfil/valeria", "/sistema", "/mensajes", "/mi-cuenta", "/reservaciones", "/registro", "/iniciar-sesion", "/recuperar-contrasena"]) {
    const response = await request.get(route, { maxRedirects: 0 });
    expect(response.status()).toBe(307);
    expect(response.headers().location).toContain("/acceso");
    expect(response.headers()["cache-control"]).toBe("private, no-store");
  }
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Antes de comenzar" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "¿Qué plan hacemos hoy?" })).toHaveCount(0);
  await expect(age(page)).not.toBeChecked();
  await expect(terms(page)).not.toBeChecked();
  await expect(enter(page)).toBeDisabled();
  await expect(page.locator("input[type=date], input[type=file]")).toHaveCount(0);
  await page.evaluate(() => document.fonts.ready.then(() => true));
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBeLessThanOrEqual(768);
  const panelWidth = await page.locator(".access-content").evaluate((panel) => panel.clientWidth);
  expect(panelWidth).toBeGreaterThanOrEqual(440);
  expect(panelWidth).toBeLessThanOrEqual(480);
  await expect(page.locator(".access-page img")).toHaveCount(0);
});

test("el acceso previo al registro conserva la modalidad y evita repetir consentimientos", async ({ page }) => {
  await page.goto("/registro?tipo=acompanante");
  await expect(page).toHaveURL(/acceso\?continuar/);
  await expect(age(page)).not.toBeChecked();
  await expect(terms(page)).not.toBeChecked();
  await accept(page);
  await expect(page).toHaveURL(/registro\?tipo=acompanante$/);
  await expect(page.getByText("Paso 1 de 8")).toBeVisible();
  await expect(page.getByRole("checkbox")).toHaveCount(0);
  await expect(page.locator(".account-note")).toContainText(TERMS_VERSION);
});

test("ambas casillas se requieren de forma independiente y se conservan los filtros de origen", async ({ page }) => {
  const destination = "/explorar?ciudad=cdmx&categoria=experiencias";
  await page.goto(destination);
  await terms(page).check();
  await expect(enter(page)).toBeDisabled();
  await terms(page).uncheck();
  await age(page).check();
  await expect(enter(page)).toBeDisabled();
  await terms(page).check();
  await expect(enter(page)).toBeEnabled();
  await enter(page).click();
  await expect(page).toHaveURL(destination, { timeout: 15_000 });
  await expect(page.getByLabel("Ciudad")).toHaveValue("cdmx");
});

test("los tres documentos legales se leen sin aceptación y conservan el regreso al perfil", async ({ page, context }) => {
  await page.goto("/perfil/mariana");
  const gate = page.url();
  await page.getByRole("link", { name: "Términos y condiciones", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Términos y condiciones de uso", level: 1 })).toBeVisible();
  await expect(page.getByText(/Pendiente de revisión jurídica/)).toBeVisible();
  await page.getByRole("link", { name: "Aviso de privacidad", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Aviso de privacidad", level: 1 })).toBeVisible();
  await page.getByRole("link", { name: "Normas de comunidad", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Normas de comunidad", level: 1 })).toBeVisible();
  expect((await context.cookies()).some((cookie) => cookie.name === ACCESS_COOKIE)).toBe(false);
  await page.getByRole("link", { name: "Volver al acceso" }).click();
  await expect(page).toHaveURL(gate);
  await accept(page);
  await expect(page).toHaveURL(/\/perfil\/mariana$/);
  await expect(page.getByRole("heading", { level: 1, name: "Mariana, 33" })).toBeVisible();
});

test("la cookie recuerda la versión aceptada en recargas y nuevas pestañas", async ({ page, context }) => {
  await page.goto("/perfil/valeria");
  await accept(page);
  await page.reload();
  await expect(page.getByRole("heading", { name: "Valeria, 28", level: 1 })).toBeVisible();
  const cookie = (await context.cookies()).find((item) => item.name === ACCESS_COOKIE);
  expect(cookie?.httpOnly).toBe(true);
  expect(cookie?.sameSite).toBe("Lax");
  const value = JSON.parse(decodeURIComponent(cookie!.value));
  expect(value).toEqual({ adult: true, termsVersion: TERMS_VERSION, acceptedAt: expect.any(String) });
  expect(Number.isFinite(Date.parse(value.acceptedAt))).toBe(true);
  const other = await context.newPage();
  await other.goto("/explorar");
  await expect(other.getByRole("heading", { name: "Explora planes" })).toBeVisible();
  await other.close();
});

test("una versión anterior exige una nueva aceptación y conserva la ruta", async ({ page, context, baseURL }) => {
  await context.addCookies([{
    name: ACCESS_COOKIE, url: baseURL!, httpOnly: true, sameSite: "Lax",
    value: encodeURIComponent(JSON.stringify({ adult: true, termsVersion: "anterior", acceptedAt: new Date().toISOString() })),
  }]);
  await page.goto("/perfil/valeria");
  await expect(page.getByRole("heading", { name: "Antes de comenzar" })).toBeVisible();
  await expect(age(page)).not.toBeChecked();
  await expect(terms(page)).not.toBeChecked();
  await accept(page);
  await expect(page).toHaveURL(/\/perfil\/valeria$/);
  const renewed = (await context.cookies()).find((item) => item.name === ACCESS_COOKIE);
  expect(JSON.parse(decodeURIComponent(renewed!.value)).termsVersion).toBe(TERMS_VERSION);
});

test("el servidor exige ambas declaraciones y aplica los términos vigentes", async ({ request, baseURL }) => {
  const incomplete = await request.post("/acceso/confirmar", {
    headers: { origin: new URL(baseURL!).origin },
    form: { adulto: "si", version: TERMS_VERSION, continuar: "/explorar" }, maxRedirects: 0,
  });
  expect(incomplete.status()).toBe(303);
  expect(incomplete.headers().location).toContain("estado=incompleto");
  expect(incomplete.headers()["set-cookie"]).toBeUndefined();
  const stale = await request.post("/acceso/confirmar", {
    form: { adulto: "si", terminos: "si", version: "anterior" }, maxRedirects: 0,
  });
  expect(stale.headers().location).toContain("estado=version");
  expect(stale.headers()["set-cookie"]).toBeUndefined();
});

test("salir deja fuera del marketplace y no guarda una aceptación", async ({ page, context }) => {
  await page.goto("/explorar");
  await page.getByRole("link", { name: "Salir", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Has salido de ¿Vamos?" })).toBeVisible();
  expect((await context.cookies()).some((cookie) => cookie.name === ACCESS_COOKIE)).toBe(false);
  await page.getByRole("link", { name: "Volver al acceso" }).click();
  await expect(enter(page)).toBeDisabled();
});

test("el acceso móvil se puede completar con teclado y pasa la auditoría automatizada", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/explorar");
  await expect(page.getByRole("heading", { name: "Antes de comenzar" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  expect(result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }))).toEqual([]);
  await page.getByRole("link", { name: "¿Vamos?, acceso" }).focus();
  await page.keyboard.press("Tab");
  await expect(age(page)).toBeFocused();
  await page.keyboard.press("Space");
  await page.keyboard.press("Tab");
  await expect(terms(page)).toBeFocused();
  await page.keyboard.press("Space");
  await enter(page).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "Explora planes" })).toBeVisible();
});

test("los documentos legales caben en móvil y pasan axe en la página de privacidad", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  for (const slug of ["terminos", "privacidad", "normas-de-comunidad"]) {
    const response = await page.goto("/legal/" + slug);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
    if (slug === "privacidad") {
      const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
      expect(result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }))).toEqual([]);
    }
  }
});
