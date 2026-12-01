import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ path: "/" });

/**
 * Foundation placeholder. This is deliberately NOT a Blindside design: the
 * home page will be rebuilt from the Figma frames once the file is readable
 * (docs/IMPLEMENTATION_PLAN.md, phase 3). Do not ship this to production.
 */
export default function HomePage() {
  return (
    <main id="main" tabIndex={-1} className="container-site flex flex-1 flex-col justify-center py-[var(--section-space)]">
      <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        Blindside
      </h1>
      <p className="mt-4 max-w-prose text-lg text-fg-muted">
        This site is being built. The design is in progress.
      </p>
    </main>
  );
}
