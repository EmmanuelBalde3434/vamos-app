import { expect, test } from "./accepted-market";
import { addDays, today } from "../src/domain/booking";

test("el buscador inicial conserva categoría, modalidad virtual y fecha", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/¿Vamos\?/);
  await page.getByLabel("¿Dónde?").selectOption("virtual");
  await page.getByLabel("¿Qué plan?").selectOption("videollamadas");
  const date = addDays(today(), 4);
  await page.getByLabel("¿Cuándo?").fill(date);
  await page.getByRole("button", { name: "Explorar", exact: true }).click();
  await expect(page).toHaveURL(new RegExp("categoria=videollamadas&modalidad=virtual&fecha=" + date));
  await expect(page.getByRole("heading", { name: "Explora planes" })).toBeVisible();
  await expect(page.getByLabel("Disponibilidad")).toHaveValue(date);
});

test("el catálogo combina filtros, muestra precios pertinentes y restablece resultados", async ({ page }) => {
  await page.goto("/explorar");
  const results = page.getByRole("article");
  await expect(results).toHaveCount(12);
  await page.getByRole("link", { name: "Videollamadas", exact: true }).first().click();
  await page.getByLabel("Ciudad").selectOption("gdl");
  await page.getByLabel("Modalidad").selectOption("virtual");
  await page.getByLabel("Interés").selectOption("Arte");
  await page.getByLabel("Mínimo").fill("200");
  await page.getByLabel("Máximo").fill("260");
  await page.getByRole("button", { name: "Aplicar filtros" }).click();
  await expect(results).toHaveCount(1);
  await expect(results.first()).toContainText("Nina, 29");
  await expect(results.first()).toContainText("$250");
  await expect(results.first()).toContainText("$250 MXN · 60 min");
  await page.reload();
  await expect(results).toHaveCount(1);
  await page.getByLabel("Máximo").fill("230");
  await page.getByRole("button", { name: "Aplicar filtros" }).click();
  await expect(page.getByRole("heading", { name: "No encontramos perfiles" })).toBeVisible();
  await page.getByRole("link", { name: "Restablecer filtros" }).click();
  await expect(results).toHaveCount(12);
});

test("búsqueda insensible a acentos y ordenamiento de precios", async ({ page }) => {
  await page.goto("/explorar");
  await page.getByLabel("Buscar perfiles").fill("fotografia");
  await page.getByRole("button", { name: "Buscar", exact: true }).click();
  const results = page.getByRole("article");
  await expect(results).toHaveCount(2);
  await expect(results.first()).toContainText("Nina");
  await page.getByRole("link", { name: "Experiencias", exact: true }).first().click();
  await expect(page).toHaveURL(/categoria=experiencias/);
  await page.getByLabel("Ordenar por").selectOption("precio-desc");
  await expect(results.first()).toContainText("Camila");
  await expect(page).toHaveURL(/orden=precio-desc/);
  await page.goBack();
  await expect(results.first()).toContainText("Nina");
  await expect(page.getByLabel("Ordenar por")).toHaveValue("");
});

test("favoritos se comparten entre landing, catálogo y perfil y sobreviven a recargas", async ({ page }) => {
  await page.goto("/");
  const favorite = page.getByRole("button", { name: "Valeria en favoritos" });
  await favorite.click();
  await expect(favorite).toHaveAttribute("aria-pressed", "true");
  await page.goto("/explorar?favoritos=1");
  await expect(page.getByRole("article")).toHaveCount(1);
  await page.getByRole("link", { name: "Valeria, 28" }).click();
  await page.reload();
  await expect(favorite).toHaveAttribute("aria-pressed", "true");
  await favorite.click();
  await page.goto("/explorar?favoritos=1");
  await expect(page.getByRole("heading", { name: "Aún no tienes favoritos" })).toBeVisible();
});

test("reserva local calcula los importes, evita solapes y se puede cancelar", async ({ page }) => {
  await page.goto("/perfil/valeria");
  const booking = page.getByRole("region", { name: "Solicita un plan" });
  await booking.getByLabel("Duración").selectOption("90");
  await expect(booking.getByText("$440 MXN", { exact: true })).toBeVisible();
  await booking.getByText("Ver desglose del servicio").click();
  await expect(booking.getByText("$66", { exact: true })).toBeVisible();
  await expect(booking.getByText("$374", { exact: true })).toBeVisible();
  await booking.locator(".date-suggestions button").first().click();
  const select = booking.getByLabel("Horario (Centro de México)");
  const date = await booking.getByLabel("Fecha", { exact: true }).inputValue();
  const time = await select.locator("option").nth(1).getAttribute("value");
  expect(time).toBeTruthy();
  await select.selectOption(time!);
  await booking.getByRole("button", { name: "Guardar solicitud" }).click();
  await expect(booking.getByRole("status")).toContainText("No se realizará ningún cobro ni encuentro real");
  await expect(select.locator('option[value="' + time + '"]')).toHaveCount(0);
  await page.reload();
  await expect(booking.getByText("Solicitudes guardadas")).toBeVisible();
  await booking.getByRole("button", { name: /^Cancelar Café/ }).click();
  await expect(booking.getByRole("status")).toContainText("cancelada");
  await booking.getByLabel("Fecha", { exact: true }).fill(date);
  await expect(select.locator('option[value="' + time + '"]')).toHaveCount(1);
});

test("fotos privadas y protegidas se sustituyen desde origen; estados y chat persisten", async ({ page }) => {
  await page.goto("/perfil/ines");
  await expect(page.getByText("Fotos protegidas", { exact: true })).toBeVisible();
  await expect(page.locator(".profile-gallery img")).toHaveCount(0);
  await page.goto("/perfil/mariana");
  await expect(page.getByText("Fotos privadas", { exact: true })).toBeVisible();
  await expect(page.locator(".profile-gallery img")).toHaveCount(0);
  await page.getByRole("button", { name: "Solicitar acceso a fotos" }).click();
  const chat = page.getByRole("dialog");
  await expect(chat.getByText("Solicitud guardada")).toBeVisible();
  await chat.getByText("Ver respuestas de ejemplo").click();
  await chat.getByRole("button", { name: "Marcar pendiente" }).click();
  await expect(chat.getByText("Pendiente de revisión")).toBeVisible();
  await chat.getByRole("button", { name: "Rechazar acceso" }).click();
  await expect(chat.getByText("Solicitud rechazada")).toBeVisible();
  await chat.getByRole("button", { name: "Solicitar acceso" }).click();
  await chat.getByText("Ver respuestas de ejemplo").click();
  await chat.getByRole("button", { name: "Marcar pendiente" }).click();
  await chat.getByRole("button", { name: "Aceptar acceso" }).click();
  await expect(chat.getByText("Solicitud aceptada")).toBeVisible();
  await expect(page.locator(".profile-gallery img")).toHaveCount(0);
  await chat.getByRole("button", { name: "Revocar acceso" }).click();
  await expect(chat.getByText("Acceso revocado")).toBeVisible();
  await chat.getByLabel("Mensaje", { exact: true }).fill("Hola, ¿podemos acordar un horario?");
  await chat.getByRole("button", { name: "Guardar mensaje" }).click();
  await chat.getByRole("button", { name: "Reportar" }).click();
  await chat.getByRole("button", { name: "Bloquear", exact: true }).click();
  await expect(chat.getByLabel("Mensaje", { exact: true })).toHaveCount(0);
  await page.reload();
  await page.getByRole("button", { name: "Abrir conversación" }).click();
  await expect(chat.getByText("Hola, ¿podemos acordar un horario?")).toBeVisible();
  await expect(chat.getByRole("button", { name: "Reporte guardado" })).toBeDisabled();
  await chat.getByRole("button", { name: "Desbloquear" }).click();
  await expect(chat.getByLabel("Mensaje", { exact: true })).toBeVisible();
});

test("galería, preguntas frecuentes y registro responden al teclado", async ({ page }) => {
  await page.goto("/perfil/camila");
  await page.getByRole("button", { name: "Ver galería" }).click();
  const gallery = page.getByRole("dialog");
  await expect(gallery.getByText("Foto 1 de 2")).toBeVisible();
  await gallery.getByRole("button", { name: "Foto siguiente" }).click();
  await expect(gallery.getByText("Foto 2 de 2")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(gallery).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Ver galería" })).toBeFocused();
  await page.goto("/");
  const question = page.getByText("¿Cómo funcionan las tarifas?", { exact: true });
  await question.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByText("Cada acompañante elige el precio", { exact: false })).toBeVisible();
  await page.getByRole("link", { name: "Crear cuenta" }).press("Enter");
  await expect(page).toHaveURL(/\/registro$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("¿Qué te gustaría hacer?");
  await page.getByRole("button", { name: /Quiero encontrar/ }).press("Enter");
  await expect(page.getByRole("heading", { name: "Crea tu cuenta" })).toBeFocused();
});

test("respuestas de la demo excluyen indexación y resuelven páginas desconocidas", async ({ request }) => {
  const home = await request.get("/");
  expect(home.status()).toBe(200);
  expect(home.headers()["x-robots-tag"]).toBe("noindex, nofollow");
  expect(await home.text()).toContain('content="noindex, nofollow"');
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /");
  expect((await request.get("/perfil/no-existe")).status()).toBe(404);
});

const viewportSizes = [[360, 800], [390, 844], [768, 1024], [1024, 768], [1440, 900], [1920, 1080]];

for (const [width, height] of viewportSizes) {
  test("rutas principales caben sin desbordamiento en " + width + " × " + height, async ({ page }) => {
    await page.setViewportSize({ width, height });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => { if (message.type() === "error" && /hydrat/i.test(message.text())) errors.push(message.text()); });
    for (const [route, title] of [["/", /¿Qué plan hacemos hoy\?/], ["/explorar", /Explora planes/], ["/perfil/valeria", /Valeria/]] as const) {
      await page.goto(route);
      await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
      await page.evaluate(() => document.fonts.ready.then(() => true));
      expect(await page.evaluate(() => document.documentElement.scrollWidth), route).toBeLessThanOrEqual(width);
      if (width === 1440 && route === "/") {
        await expect(page.locator(".category-image").first()).toBeInViewport({ ratio: 0.25 });
      }
      if (width === 1440 && route === "/explorar") {
        await expect(page.getByRole("article").nth(3)).toBeInViewport();
        const firstRow = await page.getByRole("article").evaluateAll((cards) =>
          cards.filter((card) => card.getBoundingClientRect().top === cards[0].getBoundingClientRect().top).length);
        expect(firstRow).toBe(4);
      }
    }
    expect(errors).toEqual([]);
  });
}

test("menú y filtros móviles abren, aplican cambios y actualizan la URL", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Abrir menú" }).click();
  await expect(page.getByRole("button", { name: "Cerrar menú" })).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("button", { name: "Cerrar menú" }).click();
  await page.getByRole("navigation", { name: "Navegación móvil" }).getByRole("link", { name: "Explorar" }).click();
  await expect(page.getByRole("heading", { name: "Explora planes" })).toBeVisible();
  await page.getByRole("button", { name: "Filtros", exact: true }).click();
  const filters = page.getByRole("dialog", { name: "Filtrar perfiles" });
  await filters.getByLabel("Ciudad").selectOption("puebla");
  await filters.getByRole("button", { name: "Aplicar filtros" }).click();
  await expect(page).toHaveURL(/ciudad=puebla/);
  await expect(page.getByRole("article")).toHaveCount(2);
  await expect(filters).toHaveCount(0);
});
