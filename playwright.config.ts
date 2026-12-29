import { defineConfig, devices } from "@playwright/test";

const providedUrl = process.env.VAMOS_TEST_URL;
const channel = process.env.VAMOS_TEST_CHANNEL;
const baseURL = providedUrl ?? "http://127.0.0.1:3173";
const nextMode = process.env.VAMOS_TEST_PRODUCTION === "1" ? "start" : "dev";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  workers: 3,
  use: { baseURL, trace: { mode: "retain-on-failure", screenshots: false } },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"], channel } }],
  webServer: providedUrl ? undefined : {
    command: "pnpm " + nextMode + " --hostname 127.0.0.1 --port 3173",
    url: baseURL,
    timeout: 120_000,
  },
});
