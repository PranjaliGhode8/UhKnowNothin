"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, RefreshCw, Sparkles } from "lucide-react";
import { useCuriosity } from "@/context/CuriosityProvider";
import { getAllCategories, getAllFacts, getDailyFeaturedFact } from "@/lib/content";
import { FactIllustration } from "@/components/illustrations/FactIllustration";
import { BookmarkButton, ShareButton } from "@/components/FactActions";
import { PeekingCatTop } from "@/components/illustrations/PlayfulCats";

export function FeaturedDailyFact() {
  const { todayKey } = useCuriosity();
  const facts = useMemo(() => getAllFacts(), []);
  const categories = useMemo(() => getAllCategories(), []);
  const categoryMap = useMemo(
    () => new Map(categories.map((c) => [c.slug, c])),
    [categories]
  );

  const todaysFact = useMemo(() => getDailyFeaturedFact(todayKey), [todayKey]);
  const [previewOffset, setPreviewOffset] = useState(0);

  const activeFact = useMemo(() => {
    if (previewOffset === 0) return todaysFact;
    const baseIdx = facts.findIndex((f) => f.slug === todaysFact.slug);
    const nextIdx = (Math.max(0, baseIdx) + previewOffset) % facts.length;
    return facts[nextIdx] ?? todaysFact;
  }, [facts, previewOffset, todaysFact]);

  const activeCategory = categoryMap.get(activeFact.category);

  return (
    <section aria-labelledby="todays-curious-fact" className="scroll-mt-24" id="todays-fact">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-[var(--olive)] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[var(--butter-deep)]" />
            {previewOffset === 0 ? "Today's Curious Fact" : "Archive Preview Edition"}
          </p>
          <h2
            id="todays-curious-fact"
            className="font-display mt-1 text-3xl font-bold text-[var(--ink-primary)] sm:text-4xl"
          >
            {previewOffset === 0
              ? "Something Remarkable for Today"
              : "Another Wonder From the Almanac"}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {previewOffset !== 0 && (
            <button
              type="button"
              onClick={() => setPreviewOffset(0)}
              className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-cream)] px-3.5 py-1.5 text-xs font-medium text-[var(--forest)] hover:border-[var(--forest)]"
            >
              Back to Today&apos;s Pick
            </button>
          )}
          <button
            type="button"
            onClick={() => setPreviewOffset((prev) => prev + 1)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-cream)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Peek Next Fact</span>
          </button>
        </div>
      </div>

      <div className="editorial-card relative rounded-[2rem] p-5 sm:p-8 lg:p-10">
        {/* Cat sitting atop today's featured card */}
        <div className="absolute -top-[48px] right-12 hidden md:block">
          <PeekingCatTop mood="happy" />
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Illustration Frame */}
          <div className="lg:col-span-5">
            <Link
              href={`/fact/${activeFact.slug}`}
              className="block transition-transform duration-300 hover:scale-[1.01]"
            >
              <FactIllustration
                illustrationKey={activeFact.image}
                category={activeFact.category}
              />
            </Link>
          </div>

          {/* Copy & Actions */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href={`/category/${activeFact.category}`}
                className="inline-flex items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-butter-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--forest)] transition-colors hover:bg-[var(--butter)]/60"
              >
                {activeCategory?.name ?? activeFact.category}
              </Link>
              <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-parchment)] px-3 py-1 text-xs font-medium text-[var(--ink-secondary)]">
                {activeFact.difficulty} · {activeFact.readTimeMinutes} min read
              </span>
            </div>

            <h3 className="font-display mt-4 text-3xl leading-tight font-bold text-[var(--ink-primary)] sm:text-4xl lg:text-[2.6rem]">
              {activeFact.title}
            </h3>

            <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              {activeFact.shortDescription}
            </p>

            <blockquote className="mt-5 rounded-2xl border-l-3 border-[var(--butter-deep)] bg-[var(--bg-parchment)]/75 px-4 py-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
              <span className="font-semibold text-[var(--forest)]">
                A deeper wonder:{" "}
              </span>
              {activeFact.deepWonder}
            </blockquote>

            <div className="mt-5 flex items-center gap-2 text-xs text-[var(--ink-muted)]">
              <span>Verified source:</span>
              <a
                href={activeFact.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[var(--olive)] underline decoration-[var(--border-strong)] underline-offset-3 hover:text-[var(--forest)]"
              >
                <span>{activeFact.source}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={`/fact/${activeFact.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--forest)] px-6 py-3 text-sm font-semibold text-[#FAF6EE] shadow-xs transition-transform hover:translate-y-[-1px] dark:text-[#121814]"
              >
                <span>Read more</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <ShareButton
                title={activeFact.title}
                text={activeFact.shortDescription}
                path={`/fact/${activeFact.slug}`}
              />

              <BookmarkButton slug={activeFact.slug} title={activeFact.title} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
