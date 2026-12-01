import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = [
  { path: "/", status: 200 },
  { path: "/this-page-does-not-exist", status: 404 },
];

/** Viewport widths from the brief's breakpoint table (smallest of each band). */
const WIDTHS = [320, 375, 431, 768, 1024, 1440, 1920];

test.describe("foundation", () => {
  for (const { path, status } of PAGES) {
    test(`${path} responds ${status} with one h1 and a main landmark`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(status);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("main#main")).toBeVisible();
      await expect(page).toHaveTitle(/Blindside/);
    });

    test(`${path} has no automatically detectable WCAG 2.2 AA violations`, async ({ page }) => {
      await page.goto(path);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(results.violations).toEqual([]);
    });
  }

  test("security headers are present on HTML responses", async ({ request }) => {
    const response = await request.get("/");
    const headers = response.headers();
    expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["x-powered-by"]).toBeUndefined();
  });

  test("robots.txt blocks crawling before launch and pages carry noindex", async ({ page, request }) => {
    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toMatch(/Disallow: \/\s*$/m);
    await page.goto("/");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });

  test("sitemap.xml is served and lists the home page", async ({ request }) => {
    const response = await request.get("/sitemap.xml");
    expect(response.status()).toBe(200);
    expect(await response.text()).toContain("<loc>");
  });

  test("health endpoint reports ok without leaking details", async ({ request }) => {
    const response = await request.get("/api/health");
    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual({ status: "ok" });
  });

  test("skip link is the first tab stop and moves focus to main content", async ({ page, browserName, isMobile }) => {
    test.skip(isMobile, "No keyboard on touch devices");
    test.skip(browserName === "webkit", "Safari skips links on Tab unless the user enables it");
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to main content" });
    await expect(skip).toBeFocused();
    await skip.press("Enter");
    await expect(page).toHaveURL(/#main$/);
  });

  for (const width of WIDTHS) {
    test(`no horizontal scroll at ${width}px`, async ({ page, isMobile }) => {
      test.skip(isMobile, "Width sweep runs on desktop projects");
      await page.setViewportSize({ width, height: 900 });
      for (const { path } of PAGES) {
        await page.goto(path);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow, `${path} overflows at ${width}px`).toBeLessThanOrEqual(0);
      }
    });
  }
});
