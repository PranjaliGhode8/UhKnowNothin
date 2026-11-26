import React from "react";
import type { Metadata } from "next";
import { Bookmark } from "lucide-react";
import { SavedNotebook } from "@/components/SavedNotebook";

export const metadata: Metadata = {
  title: "Saved Curiosities — Personal Notebook",
  description:
    "Revisit your bookmarked UhKnowNothin facts, check your reading streak, and view your quiz & arcade curiosity score.",
};

export default function SavedPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <header className="mb-8 max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-butter-soft)] px-3.5 py-1 text-xs font-semibold tracking-wider text-[var(--forest)] uppercase">
          <Bookmark className="h-3.5 w-3.5" />
          <span>Personal Almanac</span>
        </div>
        <h1 className="font-display mt-3 text-4xl font-bold text-[var(--ink-primary)] sm:text-5xl">
          Saved Curiosities
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
          Facts you&apos;ve tucked away to revisit, share over dinner, or verify
          later—stored safely right inside your browser.
        </p>
      </header>

      <SavedNotebook />
    </div>
  );
}
