"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BookOpen, Search, SlidersHorizontal, X } from "lucide-react";
import {
  getAllCategories,
  getAllFacts,
  getCategoryFactCounts,
} from "@/lib/content";
import type { DifficultyLevel } from "@/types/content";
import { FactCard } from "@/components/FactCard";

type SortMode = "curated" | "newest" | "shortest" | "alphabetical";

export function DiscoverExplorer() {
  const searchParams = useSearchParams();
  const paramQ = searchParams.get("q") ?? "";

  const [prevParamQ, setPrevParamQ] = useState(paramQ);
  const [query, setQuery] = useState(paramQ);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all");
  const [sortMode, setSortMode] = useState<SortMode>("curated");

  if (paramQ !== prevParamQ) {
    setPrevParamQ(paramQ);
    setQuery(paramQ);
  }

  const categories = useMemo(() => getAllCategories(), []);
  const allFacts = useMemo(() => getAllFacts(), []);
  const counts = useMemo(() => getCategoryFactCounts(), []);
  const categoryMap = useMemo(
    () => new Map(categories.map((c) => [c.slug, c])),
    [categories]
  );

  const filteredFacts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = allFacts.filter((fact) => {
      if (selectedCategory !== "all" && fact.category !== selectedCategory) {
        return false;
      }
      if (
        selectedDifficulty !== "all" &&
        fact.difficulty !== selectedDifficulty
      ) {
        return false;
      }
      if (!q) return true;
      return (
        fact.title.toLowerCase().includes(q) ||
        fact.shortDescription.toLowerCase().includes(q) ||
        fact.fullExplanation.toLowerCase().includes(q) ||
        fact.source.toLowerCase().includes(q) ||
        (categoryMap.get(fact.category)?.name.toLowerCase().includes(q) ??
          false)
      );
    });

    const sorted = [...list];
    if (sortMode === "newest") {
      sorted.sort((a, b) => b.publishedDate.localeCompare(a.publishedDate));
    } else if (sortMode === "shortest") {
      sorted.sort((a, b) => a.readTimeMinutes - b.readTimeMinutes);
    } else if (sortMode === "alphabetical") {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    }
    return sorted;
  }, [
    allFacts,
    categoryMap,
    query,
    selectedCategory,
    selectedDifficulty,
    sortMode,
  ]);

  const difficulties: ("all" | DifficultyLevel)[] = [
    "all",
    "Quick Wonder",
    "Deep Dive",
    "Mind-Bender",
  ];

  const hasActiveFilters =
    query.trim() !== "" ||
    selectedCategory !== "all" ||
    selectedDifficulty !== "all" ||
    sortMode !== "curated";

  const clearAll = () => {
    setQuery("");
    setSelectedCategory("all");
    setSelectedDifficulty("all");
    setSortMode("curated");
  };

  return (
    <div className="space-y-8">
      {/* Search & Controls Bar */}
      <div className="editorial-card rounded-[2rem] p-5 sm:p-6">
        <div className="grid gap-4 md:grid-cols-12 md:items-center">
          <div className="relative md:col-span-6">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[var(--olive)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search facts, topics, animals, planets, or sources..."
              aria-label="Filter curiosities by keyword"
              className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-ivory)] py-2.5 pr-10 pl-11 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--forest)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search query"
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 md:col-span-6 md:justify-end">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-[var(--ink-muted)]" />
              <select
                aria-label="Filter by difficulty"
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-ivory)] px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)] focus:border-[var(--forest)] focus:outline-none"
              >
                {difficulties.map((d) => (
                  <option key={d} value={d}>
                    {d === "all" ? "All Depths" : d}
                  </option>
                ))}
              </select>
            </div>

            <select
              aria-label="Sort curiosities"
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as SortMode)}
              className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-ivory)] px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)] focus:border-[var(--forest)] focus:outline-none"
            >
              <option value="curated">Curated Order</option>
              <option value="newest">Newest First</option>
              <option value="shortest">Quickest Reads</option>
              <option value="alphabetical">A – Z</option>
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAll}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-butter-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--forest)] hover:border-[var(--forest)]"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              selectedCategory === "all"
                ? "border-[var(--forest)] bg-[var(--forest)] text-[#FAF6EE] dark:text-[#121814]"
                : "border-[var(--border-subtle)] bg-[var(--bg-ivory)] text-[var(--ink-secondary)] hover:border-[var(--forest)]"
            }`}
          >
            All ({allFacts.length})
          </button>
          {categories.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-[var(--forest)] bg-[var(--forest)] text-[#FAF6EE] font-semibold dark:text-[#121814]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-ivory)] text-[var(--ink-secondary)] hover:border-[var(--forest)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {cat.name} ({counts[cat.slug] ?? 0})
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-sm text-[var(--ink-secondary)]">
        <p className="inline-flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-[var(--olive)]" />
          <span>
            Showing{" "}
            <strong className="text-[var(--ink-primary)]">
              {filteredFacts.length}
            </strong>{" "}
            {filteredFacts.length === 1 ? "curiosity" : "curiosities"}
          </span>
        </p>
      </div>

      {/* Fact Cards Grid */}
      {filteredFacts.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredFacts.map((fact) => (
            <FactCard
              key={fact.id}
              fact={fact}
              category={categoryMap.get(fact.category)}
            />
          ))}
        </div>
      ) : (
        <div className="editorial-card rounded-[2rem] p-12 text-center">
          <h3 className="font-display text-2xl font-bold text-[var(--ink-primary)]">
            No matching curiosities found
          </h3>
          <p className="mt-2 text-sm text-[var(--ink-secondary)]">
            Try clearing one of your filters or searching a broader term like
            &ldquo;space&rdquo;, &ldquo;ocean&rdquo;, or &ldquo;history&rdquo;.
          </p>
          <button
            type="button"
            onClick={clearAll}
            className="mt-5 inline-flex items-center rounded-full bg-[var(--forest)] px-5 py-2.5 text-sm font-semibold text-[#FAF6EE] dark:text-[#121814]"
          >
            Show All Curiosities
          </button>
        </div>
      )}
    </div>
  );
}
