import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="container-site flex flex-1 flex-col justify-center py-[var(--section-space)]">
      <p className="text-sm font-medium tracking-wide text-fg-muted uppercase">Error 404</p>
      <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        We couldn’t find that page
      </h1>
      <p className="mt-4 max-w-prose text-fg-muted">
        The link may be broken, or the page may have moved.
      </p>
      <p className="mt-8">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-sm bg-accent px-5 font-medium text-accent-fg transition-opacity duration-150 hover:opacity-90"
        >
          Go to the home page
        </Link>
      </p>
    </main>
  );
}
