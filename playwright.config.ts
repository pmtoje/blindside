import { defineConfig, devices } from "@playwright/test";

const port = Number(process.env.PORT ?? 3100);
const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? `http://localhost:${port}`;

/**
 * E2E runs against a production build (`next build && next start`), never the
 * dev server, so headers, caching and bundles match what users get.
 *
 * Browsers: CI installs Chromium, Firefox and WebKit. Locally, set
 * PW_BROWSERS=chromium to run only what is installed.
 */
const wanted = (process.env.PW_BROWSERS ?? "chromium,firefox,webkit").split(",");

const allProjects = [
  { name: "chromium", use: { ...devices["Desktop Chrome"] } },
  { name: "firefox", use: { ...devices["Desktop Firefox"] } },
  { name: "webkit", use: { ...devices["Desktop Safari"] } },
  { name: "mobile-chromium", use: { ...devices["Pixel 7"] } },
  { name: "mobile-webkit", use: { ...devices["iPhone 15"] } },
];

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL,
    trace: "off",
    screenshot: "only-on-failure",
  },
  projects: allProjects.filter((project) =>
    wanted.some((browser) => project.name === browser || project.name.endsWith(`-${browser}`)),
  ),
  webServer: process.env.PLAYWRIGHT_BASE_URL
    ? undefined
    : {
        command: `npm run start -- --port ${port}`,
        url: `${baseURL}/api/health`,
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
      },
});
