import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Compass } from "lucide-react";
import { DiscoverExplorer } from "@/components/DiscoverExplorer";

export const metadata: Metadata = {
  title: "Discover All Curiosities",
  description:
    "Browse 32+ verified facts across science, space mysteries, strange history, animal wonders, human psychology, and thought experiments.",
};

export default function DiscoverPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <header className="mb-8 max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-butter-soft)] px-3.5 py-1 text-xs font-semibold tracking-wider text-[var(--forest)] uppercase">
          <Compass className="h-3.5 w-3.5" />
          <span>The Almanac Archive</span>
        </div>
        <h1 className="font-display mt-3 text-4xl font-bold text-[var(--ink-primary)] sm:text-5xl">
          Discover Everything Curious
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
          Browse our full collection of verified wonders—complete with source
          citations, editorial illustrations, and deeper explanations.
        </p>
      </header>

      <Suspense
        fallback={
          <div className="editorial-card rounded-[2rem] p-10 text-center text-sm text-[var(--ink-muted)]">
            Opening the curiosity archive...
          </div>
        }
      >
        <DiscoverExplorer />
      </Suspense>
    </div>
  );
}
