import { describe, expect, it } from "vitest";
import { parseEnv } from "@/lib/env";

describe("parseEnv", () => {
  it("applies safe defaults: localhost and not indexable", () => {
    const env = parseEnv({});
    expect(env.NEXT_PUBLIC_SITE_URL).toBe("http://localhost:3000");
    expect(env.NEXT_PUBLIC_SITE_INDEXABLE).toBe(false);
  });

  it("strips trailing slashes from the site URL", () => {
    const env = parseEnv({ NEXT_PUBLIC_SITE_URL: "https://example.com///" });
    expect(env.NEXT_PUBLIC_SITE_URL).toBe("https://example.com");
  });

  it("only treats the exact string 'true' as indexable", () => {
    expect(parseEnv({ NEXT_PUBLIC_SITE_INDEXABLE: "true" }).NEXT_PUBLIC_SITE_INDEXABLE).toBe(true);
    expect(parseEnv({ NEXT_PUBLIC_SITE_INDEXABLE: "false" }).NEXT_PUBLIC_SITE_INDEXABLE).toBe(false);
    expect(() => parseEnv({ NEXT_PUBLIC_SITE_INDEXABLE: "yes" })).toThrow(/NEXT_PUBLIC_SITE_INDEXABLE/);
  });

  it("rejects non-http site URLs", () => {
    expect(() => parseEnv({ NEXT_PUBLIC_SITE_URL: "javascript:alert(1)" })).toThrow(
      /NEXT_PUBLIC_SITE_URL/,
    );
    expect(() => parseEnv({ NEXT_PUBLIC_SITE_URL: "not a url" })).toThrow();
  });
});
