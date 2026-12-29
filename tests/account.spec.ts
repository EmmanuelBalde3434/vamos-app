import type { Page } from "@playwright/test";
import { test, expect } from "./accepted-market";
import { quote, mxn } from "../src/domain/booking";
import { marketDestination } from "../src/domain/access";

function press(page: Page, name: string) {
  return page.getByRole("button", { name, exact: true }).click();
}

const next = (page: Page) => press(page, "Continuar");
const fillExample = (page: Page) => press(page, "Usar datos de ejemplo");
const create = (page: Page) => press(page, "Crear cuenta demo");
const password = (page: Page) => page.getByLabel("Contraseña", { exact: true });
const confirmation = (page: Page) => page.getByLabel("Confirmar contraseña", { exact: true });

async function noOverflow(page: Page) {
  await page.evaluate(() => document.fonts.ready.then(() => true));
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), page.url()).toBe(true);
}

async function storage(page: Page) {
  return JSON.stringify([
    await page.evaluate(() => [JSON.stringify(localStorage), JSON.stringify(sessionStorage)]),
    await page.context().cookies(), page.url(),
  ]);
}

test("el registro cambia de paso sin claves duplicadas y conserva el borrador y el foco", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (/two children with the same key/i.test(message.text())) errors.push(message.text());
  });
  for (const tipo of ["acompanante", "cliente"]) {
    await page.goto("/registro?tipo=" + tipo);
    await fillExample(page);
    const name = page.getByLabel("Nombre público");
    await name.fill("Luna");
    await create(page);
    const heading = page.getByRole("heading", { level: 1 });
    await expect(heading).toHaveText(tipo === "cliente" ? "Confirma tu correo" : "Tu identidad y tu seguridad");
    await expect(heading).toBeFocused();
    await press(page, "Atrás");
    await expect(heading).toHaveText("Crea tu cuenta");
    await expect(heading).toBeFocused();
    await expect(name).toHaveValue("Luna");
  }
  expect(errors).toEqual([]);
});

test("sesión de cliente, errores, retorno a favoritos, persistencia y salida", async ({ page }) => {
  const href = "/explorar?ciudad=cdmx&favoritos=1";
  await page.goto(href);
  await page.locator(".demo-access").getByRole("link", { name: "Iniciar sesión" }).click();
  await expect(page).toHaveURL(/iniciar-sesion/);
  await expect(page.getByText("Próximamente")).toBeVisible();
  await press(page, "Iniciar sesión");
  await expect(page.getByRole("main").getByRole("alert")).toContainText("correo electrónico válido");
  await press(page, "Cliente demo");
  await press(page, "Mostrar contraseña");
  await expect(password(page)).toHaveAttribute("type", "text");
  await press(page, "Ocultar contraseña");
  await password(page).fill("EjemploSoloLocal");
  await press(page, "Iniciar sesión");
  await expect(page.getByRole("main").getByRole("alert")).toContainText("no coinciden");
  expect(await storage(page)).not.toContain("EjemploSoloLocal");
  await press(page, "Cliente demo");
  await press(page, "Iniciar sesión");
  await expect(page).toHaveURL((url) => url.pathname + url.search === href);
  await page.reload();
  await press(page, "Demo · Cliente");
  await press(page, "Cerrar sesión");
  await expect(page.locator(".nav-actions")).toContainText("Iniciar sesión");
  expect(await page.evaluate(() => sessionStorage.getItem("vamos:recorrido"))).toBeNull();
});

test("registro de cliente en móvil con retroceso, preferencias opcionales y reinicio", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/registro");
  await noOverflow(page);
  await page.getByRole("button", { name: /Quiero encontrar/ }).click();
  await expect(page.getByText("Paso 1 de 6")).toBeVisible();
  await expect(page.getByRole("checkbox")).toHaveCount(0);
  await expect(page.getByRole("link", { name: /aviso de privacidad/ })).toHaveAttribute("href", "/legal/privacidad");
  await create(page);
  await expect(page.getByRole("main").getByRole("alert")).toContainText("nombre público");
  await fillExample(page);
  await password(page).fill("ContraseñaIlustrativa");
  await create(page);
  await expect(page.getByRole("main").getByRole("alert")).toContainText("no coinciden");
  await confirmation(page).fill("ContraseñaIlustrativa");
  await create(page);
  await press(page, "Simular confirmación");
  await page.getByLabel("Nombre público").fill("Cielo");
  await next(page);
  await page.getByLabel("Ciudad").selectOption("qro");
  await page.getByRole("button", { name: /Videollamadas/ }).click();
  await page.goBack();
  await expect(page.getByLabel("Nombre público")).toHaveValue("Cielo");
  await next(page);
  await expect(page.getByLabel("Ciudad")).toHaveValue("qro");
  await expect(page.getByRole("button", { name: /Videollamadas/ })).toHaveAttribute("aria-pressed", "true");
  await noOverflow(page);
  await press(page, "Omitir");
  await expect(page.getByText(/no pedimos documentos/)).toBeVisible();
  await next(page);
  await press(page, "Ir al explorador");
  await expect(page).toHaveURL(/\/explorar$/);
  const saved = await storage(page);
  for (const value of ["ContraseñaIlustrativa", "Cielo", "cliente@vamos.test"]) expect(saved).not.toContain(value);
  await press(page, "Abrir menú");
  await press(page, "Demo · Cliente");
  await page.getByRole("link", { name: "Reiniciar recorrido" }).click();
  await expect(page.getByRole("button", { name: /Quiero ofrecer/ })).toBeVisible();
  expect(await page.evaluate(() => sessionStorage.getItem("vamos:recorrido"))).toBeNull();
});

test("el cliente puede comenzar a explorar con su ciudad y un plan elegido", async ({ page }) => {
  await page.goto("/registro");
  await page.getByRole("button", { name: /Quiero encontrar/ }).click();
  await fillExample(page);
  await create(page);
  await press(page, "Simular confirmación");
  await next(page);
  await page.getByLabel("Ciudad").selectOption("gdl");
  await page.getByRole("button", { name: /Videollamadas/ }).click();
  await page.getByRole("button", { name: /Eventos/ }).click();
  await next(page);
  await next(page);
  await page.getByLabel("¿Por dónde quieres empezar?").selectOption("videollamadas");
  await press(page, "Ir al explorador");
  await expect(page).toHaveURL(/explorar\?ciudad=gdl&categoria=videollamadas$/);
  await expect(page.getByRole("article").first()).toContainText("Nina");
});

test("acompañante configura varios servicios, tarifa, disponibilidad, fotos y resumen editable", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Quiero ofrecer compañía" }).click();
  await expect(page.getByText("Paso 1 de 8")).toBeVisible();
  await fillExample(page);
  await create(page);
  await expect(page.getByText("Paso 2 de 8")).toBeVisible();
  await expect(page.locator('input[type="file"], video')).toHaveCount(0);
  await next(page);
  await page.getByLabel("Presentación personal").fill("Me gusta bailar.");
  await page.getByLabel("Ciudad").selectOption("gdl");
  await page.getByLabel("Intereses").fill("Música");
  await page.getByLabel("Idiomas").fill("Español");
  await press(page, "Presencial");
  await press(page, "Virtual");
  await next(page);
  await next(page);
  await expect(page.getByRole("main").getByRole("alert")).toContainText("categoría");
  await page.getByRole("button", { name: /Citas/ }).click();
  await page.getByRole("button", { name: /Videollamadas/ }).click();
  await next(page);
  const first = page.getByRole("group", { name: "Citas" });
  await first.getByLabel("Servicio").fill("Café");
  await first.getByLabel("Precio").fill("321.50");
  await first.getByLabel("Duración").fill("90");
  const { commission, hostIncome } = quote(321.5);
  await expect(first).toContainText(mxn(commission));
  await expect(first).toContainText(mxn(hostIncome));
  const second = page.getByRole("group", { name: "Videollamadas" });
  await expect(second.getByLabel("Modalidad")).toHaveValue("virtual");
  await second.getByLabel("Precio").fill("160");
  await page.setViewportSize({ width: 360, height: 800 });
  await noOverflow(page);
  await next(page);
  await page.getByLabel("Lunes", { exact: true }).check();
  await page.getByLabel("Lunes fin").fill("09:00");
  await next(page);
  await expect(page.getByRole("main").getByRole("alert")).toContainText("posterior");
  await page.getByLabel("Lunes fin").fill("11:00");
  await next(page);
  await expect(page.getByRole("main").getByRole("alert")).toContainText("más largo");
  await page.getByLabel("Lunes fin").fill("14:00");
  await noOverflow(page);
  await next(page);
  await expect(page.getByRole("radio", { name: /Privado/ })).toBeChecked();
  await expect(page.locator("main img")).toHaveCount(0);
  await page.getByRole("radio", { name: /Público/ }).check();
  await expect(page.getByAltText(/Retrato sintético/)).toBeVisible();
  await page.getByRole("radio", { name: /Protegido/ }).check();
  await expect(page.locator("main img")).toHaveCount(0);
  await noOverflow(page);
  await next(page);
  await expect(page.getByText(/Lunes · 10:00 a 14:00/)).toBeVisible();
  await expect(page.getByText(/Protegido ·/)).toBeVisible();
  await noOverflow(page);
  await press(page, "Editar Tarifas");
  await first.getByLabel("Precio").fill("400");
  await press(page, "Volver al resumen");
  await expect(page.getByText(/Café · Presencial/)).toContainText(mxn(quote(400).hostIncome));
  await press(page, "Finalizar demo");
  await expect(page).toHaveURL(/\/explorar$/);
  await press(page, "Abrir menú");
  await expect(page.getByRole("button", { name: "Demo · Acompañante" })).toBeVisible();
});

test("recuperación de prueba con enlaces inválidos y vencidos, sin enviar datos", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/recuperar-contrasena?enlace=desconocido");
  await expect(page.getByText("Enlace no válido")).toBeVisible();
  await press(page, "Solicitar otro enlace");
  await page.getByLabel("Correo electrónico").fill("cuenta@vamos.test");
  await press(page, "Solicitar recuperación");
  await press(page, "Simular enlace expirado");
  await expect(page.getByText("El enlace expiró")).toBeVisible();
  await press(page, "Solicitar otro enlace");
  await press(page, "Solicitar recuperación");
  await press(page, "Abrir enlace de prueba");
  await page.getByLabel("Nueva contraseña", { exact: true }).fill("solo");
  await press(page, "Restablecer contraseña");
  await expect(page.getByRole("main").getByRole("alert")).toContainText("8 caracteres");
  await noOverflow(page);
  await page.getByLabel("Nueva contraseña", { exact: true }).fill("EjemploTemporal");
  await confirmation(page).fill("EjemploTemporal");
  await press(page, "Restablecer contraseña");
  await expect(page.getByText("Simulación completada")).toBeVisible();
  await page.getByRole("link", { name: "Volver a iniciar sesión" }).click();
  await expect(page).toHaveURL(/iniciar-sesion$/);
  expect(await storage(page)).not.toContain("EjemploTemporal");
  await noOverflow(page);
  await page.getByRole("link", { name: /Olvidaste/ }).click();
  await expect(page).toHaveURL(/recuperar-contrasena$/);
});

test("los retornos solo permiten rutas del marketplace", async ({ page }) => {
  for (const target of ["//otro.test", "/\\otro.test", "https://otro.test/", "/iniciar-sesion", "/registro", "/../%2f/otro.test"]) {
    expect(marketDestination(target)).toBe("/");
  }
  await page.goto("/iniciar-sesion?continuar=https%3A%2F%2Fotro.test");
  await press(page, "Acompañante demo");
  await press(page, "Iniciar sesión");
  await expect(page).toHaveURL("/");
  await expect(page.getByRole("button", { name: "Demo · Acompañante" })).toBeVisible();
});

test("inicio de sesión desde conversación y reservación conserva el origen", async ({ page }) => {
  await page.goto("/perfil/valeria");
  await expect(page.locator("#reservar .demo-access").getByRole("link", { name: "Crear cuenta" })).toHaveAttribute("href", /%23reservar/);
  await press(page, "Conversación demo");
  await page.getByRole("dialog").getByRole("link", { name: "Iniciar sesión" }).click();
  await press(page, "Cliente demo");
  await press(page, "Iniciar sesión");
  await expect(page.getByRole("dialog")).toContainText("Conversación con Valeria");
  await press(page, "Cerrar diálogo");
  await expect(page).toHaveURL(/perfil\/valeria$/);
});
