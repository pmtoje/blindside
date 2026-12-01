import { describe, expect, it } from "vitest";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { publicRoutes } from "@/lib/routes";

describe("absoluteUrl", () => {
  it("joins paths onto the site origin", () => {
    expect(absoluteUrl("/")).toBe("http://localhost:3000/");
    expect(absoluteUrl("about")).toBe("http://localhost:3000/about");
  });
});

describe("pageMetadata", () => {
  it("sets a canonical URL and Open Graph URL for the path", () => {
    const meta = pageMetadata({ path: "/about", title: "About" });
    expect(meta.alternates?.canonical).toBe("http://localhost:3000/about");
    expect(meta.openGraph).toMatchObject({ url: "http://localhost:3000/about", title: "About" });
  });

  it("can force noindex for private pages", () => {
    expect(pageMetadata({ path: "/admin", noIndex: true }).robots).toEqual({
      index: false,
      follow: false,
    });
  });
});

describe("robots and sitemap", () => {
  it("blocks all crawling while the site is not marked indexable", () => {
    expect(robots()).toEqual({ rules: { userAgent: "*", disallow: "/" } });
  });

  it("lists every public route in the sitemap", () => {
    expect(sitemap().map((entry) => entry.url)).toEqual(
      publicRoutes.map((route) => absoluteUrl(route.path)),
    );
  });
});
