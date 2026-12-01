import { env } from "@/lib/env";

/**
 * Site-wide identity. The tagline and description are placeholders until the
 * Figma audit supplies approved copy (see docs/PRODUCT_REQUIREMENTS.md).
 */
export const site = {
  name: "Blindside",
  url: env.NEXT_PUBLIC_SITE_URL,
  indexable: env.NEXT_PUBLIC_SITE_INDEXABLE,
  locale: "en_NG",
  description: "Blindside — website in development.",
} as const;

/** Absolute URL for a site path, used for canonical and Open Graph URLs. */
export function absoluteUrl(path = "/"): string {
  const normalised = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalised, `${site.url}/`).toString();
}
