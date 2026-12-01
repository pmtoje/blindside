import type { Metadata } from "next";
import { absoluteUrl, site } from "@/lib/site";

interface PageMetadataInput {
  title?: string;
  description?: string;
  path: string;
  /** Force noindex regardless of the site-wide flag (admin, drafts, errors). */
  noIndex?: boolean;
}

/** Per-page metadata with canonical URL and Open Graph defaults. */
export function pageMetadata({
  title,
  description = site.description,
  path,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  return {
    // Omit rather than pass undefined, so the layout's default title applies.
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: site.locale,
      url,
      title: title ?? site.name,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: title ?? site.name,
      description,
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
