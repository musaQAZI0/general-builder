import { defineConfig, devices } from "@playwright/test";

const baseURL = "http://localhost:3401";

// UI-only fixtures: signed test sessions and intercepted quotes; no database or email.
export default defineConfig({
  testDir: "./tests/dashboard-ui",
  timeout: 45_000,
  expect: { timeout: 15_000 },
  workers: 1,
  reporter: "list",
  use: { baseURL, screenshot: "only-on-failure" },
  projects: [
    { name: "Desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 1000 } } },
    { name: "Mobile", use: { ...devices["Pixel 5"], viewport: { width: 390, height: 844 } } },
  ],
  webServer: {
    command: "node node_modules/next/dist/bin/next dev -p 3401",
    url: baseURL,
    reuseExistingServer: false,
    timeout: 120_000,
    env: { NEXT_BUILD_DIR: ".next-dashboard-ui", NEXTAUTH_SECRET: "dashboard-ui-test-only", NEXTAUTH_URL: baseURL, RESEND_API_KEY: "", RESEND_FROM_EMAIL: "" },
  },
});
