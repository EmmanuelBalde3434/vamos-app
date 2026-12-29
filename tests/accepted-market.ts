import { expect, test as base, type APIRequestContext } from "@playwright/test";
import { TERMS_VERSION } from "../src/domain/access";

async function acceptDemo(request: APIRequestContext) {
  const response = await request.post("/acceso/confirmar", {
    form: { adulto: "si", terminos: "si", version: TERMS_VERSION, continuar: "/" },
    maxRedirects: 0,
  });
  expect(response.status()).toBe(303);
}

export const test = base.extend({
  page: async ({ page }, runTest) => {
    await acceptDemo(page.request);
    await runTest(page);
  },
  request: async ({ request }, runTest) => {
    await acceptDemo(request);
    await runTest(request);
  },
});

export { expect };
