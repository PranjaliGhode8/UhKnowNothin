"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  Copy,
  Flame,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useCuriosity } from "@/context/CuriosityProvider";
import { getAllCategories, getAllFacts } from "@/lib/content";
import { FactCard } from "@/components/FactCard";
import { SleepingCat, CatPawStamp } from "@/components/illustrations/PlayfulCats";

export function SavedNotebook() {
  const {
    hydrated,
    state,
    clearBookmarks,
    totalCuriosityPoints,
  } = useCuriosity();

  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [copiedList, setCopiedList] = useState(false);

  const allFacts = useMemo(() => getAllFacts(), []);
  const categories = useMemo(() => getAllCategories(), []);
  const categoryMap = useMemo(
    () => new Map(categories.map((c) => [c.slug, c])),
    [categories]
  );

  const savedFacts = useMemo(() => {
    if (!hydrated) return [];
    const bySlug = new Map(allFacts.map((f) => [f.slug, f]));
    return state.savedFactSlugs
      .map((slug) => bySlug.get(slug))
      .filter((f): f is NonNullable<typeof f> => Boolean(f));
  }, [allFacts, hydrated, state.savedFactSlugs]);

  const filteredSaved = useMemo(() => {
    if (categoryFilter === "all") return savedFacts;
    return savedFacts.filter((fact) => fact.category === categoryFilter);
  }, [categoryFilter, savedFacts]);

  const handleCopyReadingList = async () => {
    if (savedFacts.length === 0) return;
    const text = savedFacts
      .map(
        (fact, i) =>
          `${i + 1}. ${fact.title}\n   ${fact.shortDescription}\n   Source: ${fact.source} (${fact.sourceUrl})`
      )
      .join("\n\n");
    try {
      await navigator.clipboard.writeText(
        `My UhKnowNothin Reading List\n\n${text}`
      );
      setCopiedList(true);
      setTimeout(() => setCopiedList(false), 2400);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="space-y-8">
      {/* Personal Notebook Stats Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="editorial-card rounded-3xl p-5">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--olive)] uppercase">
            <Bookmark className="h-3.5 w-3.5" />
            Bookmarked Facts
          </p>
          <p className="font-display mt-1.5 text-3xl font-bold text-[var(--ink-primary)]">
            {hydrated ? savedFacts.length : 0}
          </p>
        </div>

        <div className="editorial-card rounded-3xl p-5">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--olive)] uppercase">
            <BookOpen className="h-3.5 w-3.5" />
            Facts Explored
          </p>
          <p className="font-display mt-1.5 text-3xl font-bold text-[var(--ink-primary)]">
            {hydrated ? state.readFactSlugs.length : 0}
          </p>
        </div>

        <div className="editorial-card rounded-3xl p-5">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--olive)] uppercase">
            <Flame className="h-3.5 w-3.5 text-[var(--butter-deep)]" />
            Current Streak
          </p>
          <p className="font-display mt-1.5 text-3xl font-bold text-[var(--ink-primary)]">
            {hydrated ? state.streak : 1} {state.streak === 1 ? "day" : "days"}
          </p>
        </div>

        <div className="editorial-card rounded-3xl p-5">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--olive)] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[var(--butter-deep)]" />
            Curiosity Score
          </p>
          <p className="font-display mt-1.5 text-3xl font-bold text-[var(--forest)]">
            {totalCuriosityPoints} pts
          </p>
        </div>
      </div>

      {savedFacts.length > 0 ? (
        <>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setCategoryFilter("all")}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  categoryFilter === "all"
                    ? "border-[var(--forest)] bg-[var(--forest)] text-[#FAF6EE] dark:text-[#121814]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-cream)] text-[var(--ink-secondary)]"
                }`}
              >
                All Saved ({savedFacts.length})
              </button>
              {categories
                .filter((cat) =>
                  savedFacts.some((f) => f.category === cat.slug)
                )
                .map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => setCategoryFilter(cat.slug)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      categoryFilter === cat.slug
                        ? "border-[var(--forest)] bg-[var(--forest)] text-[#FAF6EE] font-semibold dark:text-[#121814]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-cream)] text-[var(--ink-secondary)]"
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyReadingList}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-cream)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--forest)]"
              >
                {copiedList ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--forest)]" />
                    <span className="text-[var(--forest)]">List Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Reading List</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={clearBookmarks}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-cream)] px-4 py-2 text-xs font-medium text-[var(--terracotta)] hover:border-[var(--terracotta)]"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Clear All</span>
              </button>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredSaved.map((fact) => (
              <FactCard
                key={fact.id}
                fact={fact}
                category={categoryMap.get(fact.category)}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="editorial-card rounded-[2rem] p-10 text-center sm:p-14">
          {/* Cozy sleeping cat on the empty shelf */}
          <div className="flex justify-center mb-2">
            <SleepingCat />
          </div>

          <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-butter-soft)] text-[var(--forest)]">
            <Bookmark className="h-6 w-6" />
          </span>
          <h2 className="font-display mt-4 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
            Your curiosity cabinet is waiting.
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
            Tap the bookmark icon on any fact across Today or Discover to tuck
            your favorite wonders into this personal notebook.
            <span className="ml-1 inline-block align-middle"><CatPawStamp className="inline h-4 w-4" color="var(--butter-deep)" /></span>
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/discover"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--forest)] px-6 py-3 text-sm font-semibold text-[#FAF6EE] dark:text-[#121814]"
            >
              <span>Browse Curiosities</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-cream)] px-6 py-3 text-sm font-semibold text-[var(--ink-primary)]"
            >
              <span>See Today&apos;s Pick</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
