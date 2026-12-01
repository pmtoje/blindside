import type { Instrumentation } from "next";

/**
 * Server error reporting. Until an error-monitoring service is approved
 * (docs/ARCHITECTURE.md §Observability), errors are written as one-line JSON
 * to stderr, which every hosting platform captures. Request headers are not
 * logged: they can carry cookies and other personal data (NDPA).
 */
export const onRequestError: Instrumentation.onRequestError = async (err, request, context) => {
  const error = err instanceof Error ? err : new Error(String(err));
  const digest =
    typeof err === "object" && err !== null && "digest" in err ? String(err.digest) : undefined;

  console.error(
    JSON.stringify({
      level: "error",
      time: new Date().toISOString(),
      message: error.message,
      digest,
      method: request.method,
      path: request.path,
      routePath: context.routePath,
      routeType: context.routeType,
      renderSource: context.renderSource,
    }),
  );
};
