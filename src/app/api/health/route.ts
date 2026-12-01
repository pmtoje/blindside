/**
 * Liveness probe for the hosting platform and uptime monitoring.
 * Returns no build, dependency or environment details.
 */
export function GET() {
  return Response.json(
    { status: "ok" },
    { headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } },
  );
}
