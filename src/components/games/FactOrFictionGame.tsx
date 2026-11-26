"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import type { FactOrFictionItem } from "@/types/content";
import { useCuriosity } from "@/context/CuriosityProvider";

export function FactOrFictionGame({ items }: { items: FactOrFictionItem[] }) {
  const { updateArcade } = useCuriosity();
  const [index, setIndex] = useState(0);
  const [guess, setGuess] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = items[index];
  const answered = guess !== null;
  const isCorrect = answered && guess === current.isFact;

  const handleGuess = (choice: boolean) => {
    if (answered) return;
    setGuess(choice);
    if (choice === current.isFact) {
      const nextScore = score + 1;
      setScore(nextScore);
      setStreak((s) => s + 1);
      updateArcade((prev) => ({
        ...prev,
        factOrFictionBest: Math.max(prev.factOrFictionBest, nextScore),
        totalArcadePoints: prev.totalArcadePoints + 10,
      }));
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    if (index + 1 >= items.length) {
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setGuess(null);
    }
  };

  const handleReset = () => {
    setIndex(0);
    setGuess(null);
    setScore(0);
    setStreak(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="editorial-card rounded-3xl p-7 text-center sm:p-10">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--bg-butter-soft)] text-[var(--forest)]">
          <Sparkles className="h-6 w-6" />
        </span>
        <h3 className="font-display mt-4 text-3xl font-bold text-[var(--ink-primary)]">
          Fact or Fiction Complete!
        </h3>
        <p className="mt-2 text-base text-[var(--ink-secondary)]">
          You spotted{" "}
          <strong className="text-[var(--forest)]">
            {score} out of {items.length}
          </strong>{" "}
          truths and misconceptions accurately.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--forest)] px-6 py-3 text-sm font-semibold text-[#FAF6EE] dark:text-[#121814]"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Play Another Round</span>
        </button>
      </div>
    );
  }

  return (
    <div className="editorial-card rounded-3xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
        <span className="text-xs font-semibold tracking-wider text-[var(--olive)] uppercase">
          Statement {index + 1} of {items.length}
        </span>
        <div className="flex items-center gap-3 text-xs font-semibold">
          <span className="rounded-full bg-[var(--bg-sage-soft)] px-3 py-1 text-[var(--forest)]">
            Score: {score}
          </span>
          <span className="rounded-full bg-[var(--bg-butter-soft)] px-3 py-1 text-[var(--ink-primary)]">
            Streak: {streak}
          </span>
        </div>
      </div>

      <h3 className="font-display mt-6 text-2xl leading-snug font-bold text-[var(--ink-primary)] sm:text-3xl">
        &ldquo;{current.statement}&rdquo;
      </h3>

      <div className="mt-7 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          disabled={answered}
          onClick={() => handleGuess(true)}
          className={`rounded-2xl border px-5 py-4 text-base font-semibold transition-all ${
            answered
              ? current.isFact
                ? "border-[var(--forest)] bg-[var(--bg-sage-soft)] text-[var(--forest)]"
                : guess === true
                  ? "border-[var(--terracotta)] bg-[var(--terracotta)]/10 text-[var(--ink-primary)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-ivory)] text-[var(--ink-muted)] opacity-70"
              : "border-[var(--border-strong)] bg-[var(--bg-ivory)] text-[var(--ink-primary)] hover:border-[var(--forest)] hover:bg-[var(--bg-sage-soft)]"
          }`}
        >
          ✓ Genuine Fact
        </button>

        <button
          type="button"
          disabled={answered}
          onClick={() => handleGuess(false)}
          className={`rounded-2xl border px-5 py-4 text-base font-semibold transition-all ${
            answered
              ? !current.isFact
                ? "border-[var(--forest)] bg-[var(--bg-sage-soft)] text-[var(--forest)]"
                : guess === false
                  ? "border-[var(--terracotta)] bg-[var(--terracotta)]/10 text-[var(--ink-primary)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-ivory)] text-[var(--ink-muted)] opacity-70"
              : "border-[var(--border-strong)] bg-[var(--bg-ivory)] text-[var(--ink-primary)] hover:border-[var(--forest)] hover:bg-[var(--bg-butter-soft)]"
          }`}
        >
          ✕ Pure Fiction
        </button>
      </div>

      {answered && (
        <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-parchment)]/80 p-5">
          <div className="flex items-center gap-2">
            {isCorrect ? (
              <CheckCircle2 className="h-5 w-5 text-[var(--forest)]" />
            ) : (
              <XCircle className="h-5 w-5 text-[var(--terracotta)]" />
            )}
            <p className="font-semibold text-[var(--ink-primary)]">
              {isCorrect ? "Well spotted! (+10 pts)" : "Fooled by a tricky claim!"}
            </p>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {current.explanation}
          </p>
          <p className="mt-2 text-xs text-[var(--ink-muted)]">
            Source: {current.source}
          </p>

          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--forest)] px-5 py-2.5 text-sm font-semibold text-[#FAF6EE] dark:text-[#121814]"
            >
              <span>
                {index + 1 >= items.length ? "Finish Game" : "Next Statement"}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
