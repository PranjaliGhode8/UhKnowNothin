"use client";

import React from "react";
import Link from "next/link";
import { Award, Bookmark, Flame, Sparkles } from "lucide-react";
import { useCuriosity } from "@/context/CuriosityProvider";
import { PeekingCatTop, CatPawStamp } from "@/components/illustrations/PlayfulCats";

export function StreakBadgeCard() {
  const { hydrated, todayKey, state, totalCuriosityPoints } = useCuriosity();

  const streak = hydrated ? state.streak : 1;
  const longest = hydrated ? state.longestStreak : 1;
  const savedCount = hydrated ? state.savedFactSlugs.length : 0;

  // Build rolling 7-day calendar pill indicator ending at todayKey
  const recentDays = React.useMemo(() => {
    const parts = todayKey.split("-").map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return [];
    const [y, m, d] = parts;
    const base = new Date(y, m - 1, d);
    const visited = hydrated ? state.visitedDates : [todayKey];
    const items: { key: string; label: string; visited: boolean }[] = [];
    const weekdayShort = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    for (let offset = 6; offset >= 0; offset--) {
      const dt = new Date(base.getFullYear(), base.getMonth(), base.getDate() - offset);
      const key = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(
        2,
        "0"
      )}-${String(dt.getDate()).padStart(2, "0")}`;
      items.push({
        key,
        label: weekdayShort[dt.getDay()],
        visited: visited.includes(key) || offset === 0,
      });
    }
    return items;
  }, [todayKey, hydrated, state.visitedDates]);

  return (
    <div className="editorial-card relative rounded-[1.75rem] p-5 sm:p-6">
      {/* Playful Cat perched on top of the streak card */}
      <div className="absolute -top-[48px] right-6 hidden md:block">
        <PeekingCatTop mood="happy" />
      </div>

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-butter-soft)] shadow-xs">
            <Flame className="h-7 w-7 text-[var(--butter-deep)] animate-pulse" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[var(--olive)] uppercase">
                <CatPawStamp className="h-3 w-3" color="#567E58" />
                Daily Curiosity Streak
              </span>
              <span className="rounded-full bg-[var(--bg-sage-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--forest)]">
                Best: {longest} {longest === 1 ? "day" : "days"}
              </span>
            </div>
            <p className="font-display mt-0.5 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
              {streak} {streak === 1 ? "Day" : "Days"} of Wonder
            </p>
            <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
              Return on a new calendar day to grow your streak—repeat same-day visits never inflate it.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 sm:justify-end">
          {/* 7-day botanical rhythm */}
          <div className="flex items-center gap-1.5" aria-label="7-day visit history">
            {recentDays.map((day, idx) => (
              <div key={day.key} className="flex flex-col items-center gap-1">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full border text-[11px] font-semibold transition-colors ${
                    day.visited
                      ? idx === recentDays.length - 1
                        ? "border-[var(--forest)] bg-[var(--butter)] text-[#1F2D23]"
                        : "border-[var(--olive)] bg-[var(--bg-sage-soft)] text-[var(--forest)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-ivory)] text-[var(--ink-muted)]"
                  }`}
                >
                  {day.visited ? "✦" : "·"}
                </span>
                <span className="text-[10px] font-medium text-[var(--ink-muted)]">
                  {day.label}
                </span>
              </div>
            ))}
          </div>

          <div className="h-9 w-px bg-[var(--border-subtle)] hidden sm:block" />

          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-ivory)] px-3.5 py-2 text-center">
              <div className="flex items-center justify-center gap-1 text-xs font-semibold text-[var(--ink-primary)]">
                <Sparkles className="h-3.5 w-3.5 text-[var(--butter-deep)]" />
                <span>{totalCuriosityPoints}</span>
              </div>
              <span className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider">
                Points
              </span>
            </div>

            <Link
              href="/saved"
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-ivory)] px-3.5 py-2 text-center transition-colors hover:border-[var(--forest)]"
            >
              <div className="flex items-center justify-center gap-1 text-xs font-semibold text-[var(--ink-primary)]">
                <Bookmark className="h-3.5 w-3.5 text-[var(--forest)]" />
                <span>{savedCount}</span>
              </div>
              <span className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider">
                Saved
              </span>
            </Link>

            <Link
              href="/quiz"
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-butter-soft)] px-3.5 py-2 text-center transition-colors hover:border-[var(--forest)]"
            >
              <div className="flex items-center justify-center gap-1 text-xs font-semibold text-[var(--forest)]">
                <Award className="h-3.5 w-3.5" />
                <span>Quiz</span>
              </div>
              <span className="text-[10px] text-[var(--ink-secondary)] uppercase tracking-wider">
                Play Daily
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
