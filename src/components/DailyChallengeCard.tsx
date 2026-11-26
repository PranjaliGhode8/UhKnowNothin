"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  HelpCircle,
  XCircle,
} from "lucide-react";
import { useCuriosity } from "@/context/CuriosityProvider";
import { getAllCategories, getDailyChallenge } from "@/lib/content";
import { BattingCatYarn, CatPawStamp } from "@/components/illustrations/PlayfulCats";

export function DailyChallengeCard() {
  const { hydrated, todayKey, state, recordDailyChallenge, totalCuriosityPoints } =
    useCuriosity();
  const challenge = useMemo(() => getDailyChallenge(todayKey), [todayKey]);
  const categories = useMemo(() => getAllCategories(), []);
  const categoryName = useMemo(
    () =>
      categories.find((c) => c.slug === challenge.category)?.name ??
      challenge.category,
    [categories, challenge.category]
  );

  const challengeStorageKey = `${todayKey}:${challenge.id}`;
  const savedAttempt = hydrated
    ? state.dailyChallenges[challengeStorageKey]
    : undefined;

  const [selected, setSelected] = useState<number | null>(null);
  const effectiveSelected = savedAttempt ? savedAttempt.selectedIndex : selected;
  const submitted = Boolean(savedAttempt);

  const totalChallengesSolved = hydrated
    ? Object.keys(state.dailyChallenges).length
    : 0;
  const totalChallengesCorrect = hydrated
    ? Object.values(state.dailyChallenges).filter((c) => c.isCorrect).length
    : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selected === null || submitted) return;
    const isCorrect = selected === challenge.correctIndex;
    recordDailyChallenge(challengeStorageKey, selected, isCorrect);
  };

  return (
    <section
      aria-labelledby="daily-challenge-heading"
      className="editorial-card overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:p-10"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-butter-soft)] px-3.5 py-1 text-xs font-semibold tracking-wider text-[var(--forest)] uppercase">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Daily Challenge</span>
            <CatPawStamp className="h-3.5 w-3.5" color="var(--butter-deep)" />
          </div>

          <h2
            id="daily-challenge-heading"
            className="font-display mt-3 text-3xl font-bold text-[var(--ink-primary)] sm:text-4xl"
          >
            Test Your Curiosity Today
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
            One thoughtful riddle or science puzzle every calendar day. Submit
            your choice to reveal the answer, explanation, and earn points on
            your device.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-parchment)]/75 p-4">
              <p className="text-[11px] font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
                Challenge Score
              </p>
              <p className="font-display mt-1 text-2xl font-bold text-[var(--forest)]">
                {totalChallengesCorrect}/{totalChallengesSolved || 0}
              </p>
              <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                Daily answers right
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-parchment)]/75 p-4">
              <p className="text-[11px] font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
                Total Score
              </p>
              <p className="font-display mt-1 flex items-center gap-1.5 text-2xl font-bold text-[var(--forest)]">
                <Award className="h-5 w-5 text-[var(--butter-deep)]" />
                <span>{totalCuriosityPoints}</span>
              </p>
              <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                Saved locally
              </p>
            </div>
          </div>

          <div className="mt-5">
            <Link
              href="/quiz"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--forest)] hover:underline"
            >
              <span>Ready for more? Open the Daily Quizzes</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="relative rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-ivory)] p-5 sm:p-6 lg:col-span-7">
          {/* Playful cat batting at the challenge star */}
          <BattingCatYarn className="absolute -top-16 -right-4 z-10 opacity-80 sm:-top-20 sm:-right-6" />
          <div className="mb-3 flex items-center justify-between">
            <span className="rounded-full bg-[var(--bg-sage-soft)] px-3 py-1 text-xs font-medium text-[var(--forest)]">
              {categoryName}
            </span>
            <span className="text-xs font-medium text-[var(--ink-muted)]">
              +15 pts on correct answer
            </span>
          </div>

          <h3 className="font-display text-xl leading-snug font-semibold text-[var(--ink-primary)] sm:text-2xl">
            {challenge.question}
          </h3>

          <form onSubmit={handleSubmit} className="mt-5 space-y-2.5">
            {challenge.options.map((option, idx) => {
              const isSelected = effectiveSelected === idx;
              const isCorrectOption = idx === challenge.correctIndex;

              let styleClass =
                "border-[var(--border-subtle)] bg-[var(--bg-cream)] text-[var(--ink-primary)] hover:border-[var(--forest)]";

              if (submitted) {
                if (isCorrectOption) {
                  styleClass =
                    "border-[var(--forest)] bg-[var(--bg-sage-soft)] text-[var(--forest)] font-medium";
                } else if (isSelected && !isCorrectOption) {
                  styleClass =
                    "border-[var(--terracotta)] bg-[var(--terracotta)]/10 text-[var(--ink-primary)]";
                } else {
                  styleClass =
                    "border-[var(--border-subtle)] bg-[var(--bg-cream)]/60 text-[var(--ink-muted)] opacity-75";
                }
              } else if (isSelected) {
                styleClass =
                  "border-[var(--forest)] bg-[var(--bg-butter-soft)] text-[var(--ink-primary)] font-medium ring-1 ring-[var(--forest)]";
              }

              return (
                <button
                  key={option}
                  type="button"
                  disabled={submitted}
                  onClick={() => setSelected(idx)}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm transition-all ${styleClass}`}
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current/25 text-xs font-semibold">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{option}</span>
                  </span>
                  {submitted && isCorrectOption && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--forest)]" />
                  )}
                  {submitted && isSelected && !isCorrectOption && (
                    <XCircle className="h-5 w-5 shrink-0 text-[var(--terracotta)]" />
                  )}
                </button>
              );
            })}

            {!submitted ? (
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={selected === null}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--forest)] px-6 py-3 text-sm font-semibold text-[#FAF6EE] transition-opacity disabled:cursor-not-allowed disabled:opacity-45 dark:text-[#121814]"
                >
                  <span>Submit Choice</span>
                </button>
              </div>
            ) : (
              <div className="mt-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-cream)] p-4">
                <p className="text-sm font-semibold text-[var(--forest)]">
                  {savedAttempt?.isCorrect
                    ? "Spot on! (+15 Curiosity Points earned)"
                    : "Not quite—now you know something remarkable!"}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {challenge.explanation}
                </p>
                <p className="mt-2 text-xs text-[var(--ink-muted)]">
                  Source: {challenge.source}
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
