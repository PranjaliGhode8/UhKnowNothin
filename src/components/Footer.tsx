import React from "react";
import Link from "next/link";
import { getAllCategories } from "@/lib/content";

export function Footer() {
  const categories = getAllCategories();

  return (
    <footer className="mt-20 border-t border-[var(--border-subtle)] bg-[var(--bg-parchment)]/65">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="font-display text-2xl font-bold text-[var(--ink-primary)]">
                UhKnowNothin
              </span>
            </Link>
            <p className="font-italic-quote mt-2 text-lg text-[var(--forest)]">
              &ldquo;You know nothing. Until today.&rdquo;
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--ink-secondary)]">
              A little wonder for your day. Five quiet minutes of verified
              science, hidden history, animal marvels, and gentle brain teasers—crafted
              for curious minds everywhere.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-cream)] px-3.5 py-1.5 text-xs text-[var(--ink-secondary)]">
              <span className="h-2 w-2 rounded-full bg-[var(--olive)]" />
              <span>Every curiosity links to verified institutional sources</span>
            </div>
          </div>

          {/* Platform Routes */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.15em] text-[var(--ink-muted)] uppercase">
              Daily Editions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--forest)]"
                >
                  Today&apos;s Wonder
                </Link>
              </li>
              <li>
                <Link
                  href="/discover"
                  className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--forest)]"
                >
                  Discover Archive
                </Link>
              </li>
              <li>
                <Link
                  href="/play"
                  className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--forest)]"
                >
                  Interactive Games
                </Link>
              </li>
              <li>
                <Link
                  href="/quiz"
                  className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--forest)]"
                >
                  Daily Quizzes
                </Link>
              </li>
              <li>
                <Link
                  href="/saved"
                  className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--forest)]"
                >
                  Saved Notebook
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.15em] text-[var(--ink-muted)] uppercase">
              Curiosity Sections
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--forest)]"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center">
          <p>
            UhKnowNothin Almanac · Free daily curiosity powered by verified science &amp; history.
          </p>
          <p>
            Facts curated from NASA, Britannica, Smithsonian, NOAA &amp; peer-reviewed journals.
          </p>
        </div>
      </div>
    </footer>
  );
}
