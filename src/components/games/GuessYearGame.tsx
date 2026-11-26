"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  CalendarClock,
  Minus,
  Plus,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import type { GuessYearItem } from "@/types/content";
import { useCuriosity } from "@/context/CuriosityProvider";

function scoreYearGuess(guess: number, actual: number): number {
  const diff = Math.abs(guess - actual);
  if (diff === 0) return 100;
  if (diff <= 5) return 85;
  if (diff <= 15) return 65;
  if (diff <= 35) return 45;
  if (diff <= 75) return 25;
  return 10;
}

export function GuessYearGame({ items }: { items: GuessYearItem[] }) {
  const { updateArcade } = useCuriosity();
  const [index, setIndex] = useState(0);
  const current = items[index];

  const defaultMidYear = Math.round((current.minYear + current.maxYear) / 2);
  const [guessYear, setGuessYear] = useState(defaultMidYear);
  const [lockedGuess, setLockedGuess] = useState<number | null>(null);
  const [runTotal, setRunTotal] = useState(0);
  const [finished, setFinished] = useState(false);

  const isLocked = lockedGuess !== null;
  const roundPoints = isLocked ? scoreYearGuess(lockedGuess, current.year) : 0;
  const diffYears = isLocked ? Math.abs(lockedGuess - current.year) : 0;

  const handleLockIn = () => {
    if (isLocked) return;
    const pts = scoreYearGuess(guessYear, current.year);
    setLockedGuess(guessYear);
    const nextRun = runTotal + pts;
    setRunTotal(nextRun);
    updateArcade((prev) => ({
      ...prev,
      guessYearBestRun: Math.max(prev.guessYearBestRun, nextRun),
      totalArcadePoints: prev.totalArcadePoints + Math.round(pts / 4),
    }));
  };

  const handleNext = () => {
    if (index + 1 >= items.length) {
      setFinished(true);
    } else {
      const nextItem = items[index + 1];
      setIndex(index + 1);
      setGuessYear(Math.round((nextItem.minYear + nextItem.maxYear) / 2));
      setLockedGuess(null);
    }
  };

  const handleReset = () => {
    const first = items[0];
    setIndex(0);
    setGuessYear(Math.round((first.minYear + first.maxYear) / 2));
    setLockedGuess(null);
    setRunTotal(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="editorial-card rounded-3xl p-7 text-center sm:p-10">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--bg-butter-soft)] text-[var(--forest)]">
          <Sparkles className="h-6 w-6" />
        </span>
        <h3 className="font-display mt-4 text-3xl font-bold text-[var(--ink-primary)]">
          Chronicle Complete!
        </h3>
        <p className="mt-2 text-base text-[var(--ink-secondary)]">
          Total timeline score:{" "}
          <strong className="text-[var(--forest)]">
            {runTotal} / {items.length * 100}
          </strong>
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--forest)] px-6 py-3 text-sm font-semibold text-[#FAF6EE] dark:text-[#121814]"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Play Timeline Again</span>
        </button>
      </div>
    );
  }

  return (
    <div className="editorial-card rounded-3xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--olive)] uppercase">
          <CalendarClock className="h-4 w-4" />
          Event {index + 1} of {items.length}
        </span>
        <span className="rounded-full bg-[var(--bg-sage-soft)] px-3 py-1 text-xs font-semibold text-[var(--forest)]">
          Timeline Score: {runTotal}
        </span>
      </div>

      <h3 className="font-display mt-6 text-2xl leading-snug font-bold text-[var(--ink-primary)] sm:text-3xl">
        {current.event}
      </h3>
      <p className="mt-2 text-sm text-[var(--ink-secondary)]">
        {current.context}
      </p>

      {/* Interactive Year Slider */}
      <div className="mt-7 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-ivory)] p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <span className="text-xs font-medium text-[var(--ink-muted)]">
            {current.minYear} CE
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={isLocked || guessYear <= current.minYear}
              onClick={() =>
                setGuessYear((y) => Math.max(current.minYear, y - 1))
              }
              aria-label="Decrease year by 1"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-cream)] text-[var(--ink-primary)] disabled:opacity-40"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="font-display min-w-[100px] rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-butter-soft)] px-4 py-1.5 text-center text-2xl font-bold text-[var(--forest)]">
              {isLocked ? lockedGuess : guessYear}
            </span>
            <button
              type="button"
              disabled={isLocked || guessYear >= current.maxYear}
              onClick={() =>
                setGuessYear((y) => Math.min(current.maxYear, y + 1))
              }
              aria-label="Increase year by 1"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-cream)] text-[var(--ink-primary)] disabled:opacity-40"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>

          <span className="text-xs font-medium text-[var(--ink-muted)]">
            {current.maxYear} CE
          </span>
        </div>

        <div className="mt-5">
          <input
            type="range"
            min={current.minYear}
            max={current.maxYear}
            value={isLocked ? lockedGuess : guessYear}
            disabled={isLocked}
            onChange={(e) => setGuessYear(Number(e.target.value))}
            aria-label="Select guessed year"
            className="editorial-range"
          />
        </div>

        {!isLocked && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={handleLockIn}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--forest)] px-7 py-3 text-sm font-semibold text-[#FAF6EE] dark:text-[#121814]"
            >
              <span>Lock In {guessYear} CE</span>
            </button>
          </div>
        )}
      </div>

      {isLocked && (
        <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-parchment)]/80 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-display text-xl font-bold text-[var(--forest)]">
              Actual Year: {current.year} CE
            </p>
            <span className="rounded-full bg-[var(--butter)] px-3 py-1 text-xs font-bold text-[#1F2D23]">
              {diffYears === 0
                ? "Bullseye! +100 pts"
                : `Off by ${diffYears} ${diffYears === 1 ? "year" : "years"} · +${roundPoints} pts`}
            </span>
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
                {index + 1 >= items.length ? "Finish Timeline" : "Next Event"}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
