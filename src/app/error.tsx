"use client";

import { useEffect } from "react";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    // Server errors are reported by src/instrumentation.ts; this catches
    // client-side render errors. Swap for the monitoring SDK when approved.
    console.error(error);
  }, [error]);

  return (
    <main id="main" tabIndex={-1} className="container-site flex flex-1 flex-col justify-center py-[var(--section-space)]">
      <h1 className="font-display text-3xl font-semibold tracking-tight">Something went wrong</h1>
      <p className="mt-4 max-w-prose text-fg-muted">
        Please try again. If the problem continues, come back a little later.
      </p>
      <p className="mt-8">
        <button
          type="button"
          onClick={() => retry()}
          className="inline-flex min-h-11 items-center rounded-sm bg-accent px-5 font-medium text-accent-fg transition-opacity duration-150 hover:opacity-90"
        >
          Try again
        </button>
      </p>
    </main>
  );
}
