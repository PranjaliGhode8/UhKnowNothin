import React from "react";
import Link from "next/link";
import { ArrowRight, Compass, Gamepad2, Sparkles } from "lucide-react";
import {
  getAllCategories,
  getAllFacts,
  getCategoryFactCounts,
} from "@/lib/content";
import { HeroCatIllustration } from "@/components/illustrations/HeroCatIllustration";
import { StreakBadgeCard } from "@/components/StreakBadgeCard";
import { FeaturedDailyFact } from "@/components/FeaturedDailyFact";
import { CategoryIcon } from "@/components/CategoryIcon";
import { DailyChallengeCard } from "@/components/DailyChallengeCard";
import { FactCard } from "@/components/FactCard";

export default function HomePage() {
  const categories = getAllCategories();
  const facts = getAllFacts();
  const counts = getCategoryFactCounts();
  const categoryMap = new Map(categories.map((c) => [c.slug, c]));

  // Select 6 varied editorial highlights across categories (skipping the first default featured octopus fact)
  const moreToDiscoverSlugs = [
    "day-on-venus-longer-than-year",
    "cleopatra-and-the-moon-landing",
    "petrichor-smell-of-rain",
    "birthday-paradox-23-people",
    "bananas-are-berries-strawberries-arent",
    "cornea-breathes-oxygen-from-air",
  ];
  const moreFacts = moreToDiscoverSlugs
    .map((slug) => facts.find((f) => f.slug === slug))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));

  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-8 sm:space-y-20 sm:px-6 sm:py-12 lg:px-8">
      {/* 1. Hero Section */}
      <section className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-butter-soft)] px-4 py-1.5 text-xs font-semibold tracking-wide text-[var(--forest)]">
            <Sparkles className="h-3.5 w-3.5 text-[var(--butter-deep)]" />
            <span>You know nothing. Until today.</span>
          </div>

          <h1 className="font-display mt-5 text-4xl leading-[1.08] font-bold text-[var(--ink-primary)] sm:text-5xl lg:text-[3.5rem]">
            A little wonder for your day.
          </h1>

          <p className="font-italic-quote mt-4 text-2xl text-[var(--forest)] sm:text-[1.7rem]">
            Five minutes of curiosity, every day.
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--ink-secondary)]">
            Step away from noisy feeds into an illustrated daily almanac of
            verified science discoveries, forgotten history, peculiar creatures,
            and clever puzzles that gently reshape how you see the world.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#todays-fact"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--forest)] px-6 py-3 text-sm font-semibold text-[#FAF6EE] shadow-xs transition-transform hover:translate-y-[-1px] dark:text-[#121814]"
            >
              <span>Today&apos;s Curious Fact</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <Link
              href="/discover"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-cream)] px-5 py-3 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-parchment)]"
            >
              <Compass className="h-4 w-4 text-[var(--olive)]" />
              <span>Explore {facts.length} Curiosities</span>
            </Link>

            <Link
              href="/play"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-sage-soft)] px-5 py-3 text-sm font-semibold text-[var(--forest)] transition-colors hover:border-[var(--forest)]"
            >
              <Gamepad2 className="h-4 w-4" />
              <span>Play Games</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <HeroCatIllustration />
        </div>
      </section>

      {/* 2. Daily Streak */}
      <section aria-label="Daily curiosity streak">
        <StreakBadgeCard />
      </section>

      {/* 3. Today's Curious Fact */}
      <FeaturedDailyFact />

      {/* 4. Discovery Categories */}
      <section aria-labelledby="categories-heading">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[var(--olive)] uppercase">
              Browse by Subject
            </p>
            <h2
              id="categories-heading"
              className="font-display mt-1 text-3xl font-bold text-[var(--ink-primary)] sm:text-4xl"
            >
              Discovery Categories
            </h2>
          </div>
          <Link
            href="/discover"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--forest)] hover:underline"
          >
            <span>Browse complete archive</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => {
            const accentStyles =
              cat.accent === "butter"
                ? "bg-[var(--bg-butter-soft)] text-[var(--butter-deep)]"
                : cat.accent === "forest"
                  ? "bg-[var(--bg-sage-soft)] text-[var(--forest)]"
                  : cat.accent === "amber"
                    ? "bg-[var(--bg-parchment)] text-[var(--terracotta)]"
                    : "bg-[var(--bg-sage-soft)] text-[var(--olive)]";

            return (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="editorial-card editorial-card-interactive group flex flex-col justify-between rounded-[1.5rem] p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border-subtle)] ${accentStyles}`}
                    >
                      <CategoryIcon name={cat.icon} className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-ivory)] px-2.5 py-0.5 text-xs font-medium text-[var(--ink-muted)]">
                      {counts[cat.slug] ?? 0} facts
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-xl font-bold text-[var(--ink-primary)] transition-colors group-hover:text-[var(--forest)]">
                    {cat.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {cat.tagline}
                  </p>
                </div>

                <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--forest)]">
                  <span>Open shelf</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. Daily Challenge */}
      <DailyChallengeCard />

      {/* 6. More to Discover */}
      <section aria-labelledby="more-to-discover-heading">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[var(--olive)] uppercase">
              Curated Editorial Grid
            </p>
            <h2
              id="more-to-discover-heading"
              className="font-display mt-1 text-3xl font-bold text-[var(--ink-primary)] sm:text-4xl"
            >
              More to Discover
            </h2>
          </div>

          <Link
            href="/discover"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-cream)] px-5 py-2.5 text-sm font-semibold text-[var(--forest)] transition-colors hover:bg-[var(--bg-parchment)]"
          >
            <span>Explore all {facts.length} wonders</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {moreFacts.map((fact) => (
            <FactCard
              key={fact.id}
              fact={fact}
              category={categoryMap.get(fact.category)}
            />
          ))}
        </div>
      </section>

      {/* 7. Play & Quiz Editorial Invitation */}
      <section className="editorial-card overflow-hidden rounded-[2rem] bg-[var(--bg-parchment)]/80 p-6 sm:p-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[var(--olive)] uppercase">
              Interactive Curiosity Parlor
            </p>
            <h2 className="font-display mt-1.5 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
              Ready to play with what you&apos;ve learned?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              Challenge your intuition across five parlor games—Fact or Fiction?,
              Guess the Animal, Brain Teasers, Would You Rather?, and Guess the
              Year—or step into our themed Daily Quizzes.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/play"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--forest)] px-6 py-3 text-sm font-semibold text-[#FAF6EE] dark:text-[#121814]"
            >
              <Gamepad2 className="h-4 w-4" />
              <span>Play 5 Games</span>
            </Link>
            <Link
              href="/quiz"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-cream)] px-6 py-3 text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-butter-soft)]"
            >
              <span>Daily Quizzes</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
