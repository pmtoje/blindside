import { describe, expect, it } from "vitest";
import { buildContentSecurityPolicy, buildSecurityHeaders } from "@/lib/security/headers";

const header = (isDev: boolean, key: string) =>
  buildSecurityHeaders({ isDev }).find((h) => h.key === key)?.value;

describe("security headers", () => {
  it("sets the baseline headers in production", () => {
    expect(header(false, "X-Content-Type-Options")).toBe("nosniff");
    expect(header(false, "X-Frame-Options")).toBe("DENY");
    expect(header(false, "Referrer-Policy")).toBe("strict-origin-when-cross-origin");
    expect(header(false, "Strict-Transport-Security")).toMatch(/max-age=63072000/);
    expect(header(false, "Permissions-Policy")).toContain("camera=()");
  });

  it("omits HSTS in development so localhost over HTTP keeps working", () => {
    expect(header(true, "Strict-Transport-Security")).toBeUndefined();
  });

  it("never allows eval, plugins or framing in production", () => {
    const csp = buildContentSecurityPolicy({ isDev: false });
    expect(csp).not.toContain("unsafe-eval");
    expect(csp).toContain("object-src 'none'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("base-uri 'self'");
    expect(csp).toContain("form-action 'self'");
    expect(csp).toContain("upgrade-insecure-requests");
  });

  it("allows eval only in development, for React debugging", () => {
    expect(buildContentSecurityPolicy({ isDev: true })).toContain("'unsafe-eval'");
  });
});
