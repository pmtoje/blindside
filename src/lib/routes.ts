/**
 * Public, indexable routes. Single source for the sitemap and route tests.
 * Add each page here as it is built from the Figma frames.
 */
export interface PublicRoute {
  path: string;
  changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
  priority: number;
}

export const publicRoutes: PublicRoute[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
];

/** Private areas that must never be crawled, whatever the launch flag says. */
export const PRIVATE_PATHS = ["/api/", "/admin/"];
