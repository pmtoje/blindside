import { z } from "zod";

/**
 * Server and build-time configuration, validated once at import.
 *
 * Only `NEXT_PUBLIC_*` values may ever reach the browser. Keep secrets out of
 * this schema's public section; add them below `serverSchema` when a backend
 * integration is approved.
 */
const booleanFlag = z
  .enum(["true", "false"])
  .default("false")
  .transform((value) => value === "true");

export const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  /** Canonical origin, no trailing slash, e.g. https://www.example.com */
  NEXT_PUBLIC_SITE_URL: z
    .url({ protocol: /^https?$/ })
    .default("http://localhost:3000")
    .transform((value) => value.replace(/\/+$/, "")),
  /**
   * Search engines may index the site only when this is "true".
   * Leave it "false" for every environment except production launch.
   */
  NEXT_PUBLIC_SITE_INDEXABLE: booleanFlag,
});

export type Env = z.infer<typeof envSchema>;

export function parseEnv(source: Record<string, string | undefined>): Env {
  const result = envSchema.safeParse(source);
  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `  - ${issue.path.join(".")}: ${issue.message}`)
      .join("\n");
    throw new Error(`Invalid environment configuration:\n${details}`);
  }
  return result.data;
}

export const env = parseEnv({
  NODE_ENV: process.env.NODE_ENV,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_SITE_INDEXABLE: process.env.NEXT_PUBLIC_SITE_INDEXABLE,
});
