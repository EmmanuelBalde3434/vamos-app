import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "./accepted-market";

for (const route of ["/", "/explorar", "/perfil/valeria", "/registro", "/registro?tipo=cliente", "/iniciar-sesion", "/recuperar-contrasena", "/mi-cuenta", "/mensajes?perfil=mariana", "/reservaciones"]) {
  test("auditoría automatizada de accesibilidad en " + route, async ({ page }) => {
    await page.goto(route);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.evaluate(() => document.fonts.ready.then(() => true));
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }))).toEqual([]);
  });
}
