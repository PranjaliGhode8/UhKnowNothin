"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import type { Category, Fact } from "@/types/content";
import { FactIllustration } from "@/components/illustrations/FactIllustration";
import { BookmarkButton, ShareButton } from "@/components/FactActions";
import { CatPawStamp } from "@/components/illustrations/PlayfulCats";

export function FactCard({
  fact,
  category,
}: {
  fact: Fact;
  category?: Category;
}) {
  return (
    <article className="editorial-card editorial-card-interactive group flex h-full flex-col overflow-hidden rounded-[1.75rem]">
      <Link
        href={`/fact/${fact.slug}`}
        className="block p-3 pb-0 focus:outline-none"
        aria-label={fact.title}
      >
        <div className="overflow-hidden rounded-[1.25rem]">
          <FactIllustration
            illustrationKey={fact.image}
            category={fact.category}
            compact
            className="transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5 pt-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <Link
            href={`/category/${fact.category}`}
            className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-sage-soft)] px-3 py-1 text-xs font-medium text-[var(--forest)] transition-colors hover:border-[var(--forest)]"
          >
            {category?.name ?? fact.category.replace(/-/g, " ")}
          </Link>
          <span className="inline-flex items-center gap-1 text-xs text-[var(--ink-muted)]">
            <BookOpen className="h-3.5 w-3.5" />
            {fact.readTimeMinutes} min
          </span>
        </div>

        <Link href={`/fact/${fact.slug}`} className="group/title block">
          <h3 className="font-display text-xl leading-snug font-semibold text-[var(--ink-primary)] transition-colors group-hover/title:text-[var(--forest)]">
            {fact.title}
          </h3>
        </Link>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {fact.shortDescription}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5">
          <Link
            href={`/fact/${fact.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--forest)] transition-transform group-hover:translate-x-0.5"
          >
            <span>Read more</span>
            <ArrowRight className="h-4 w-4" />
            <CatPawStamp className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-50" color="var(--butter-deep)" />
          </Link>

          <div className="flex items-center gap-1.5">
            <ShareButton
              title={fact.title}
              text={fact.shortDescription}
              path={`/fact/${fact.slug}`}
              variant="icon"
            />
            <BookmarkButton
              slug={fact.slug}
              title={fact.title}
              variant="icon"
            />
          </div>
        </div>
      </div>
    </article>
  );
}
