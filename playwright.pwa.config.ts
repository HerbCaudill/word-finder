import { defineConfig, devices } from "@playwright/test"

export default defineConfig({
  testDir: "./e2e/pwa",
  // Each test precaches about 48 MB of word lists, so runs are slow and contend when parallel.
  timeout: 120_000,
  workers: 1,
  use: { baseURL: "http://127.0.0.1:5191", trace: "on-first-retry" },
  projects: [{ name: "production-chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: "pnpm build && pnpm preview --host 127.0.0.1 --port 5191 --strictPort",
    url: "http://127.0.0.1:5191",
    reuseExistingServer: false,
    timeout: 300_000,
  },
})
