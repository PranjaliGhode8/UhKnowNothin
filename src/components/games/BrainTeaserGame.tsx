"use client";

import React, { useState } from "react";
import { CheckCircle2, Lightbulb, XCircle } from "lucide-react";
import type { BrainTeaserItem } from "@/types/content";
import { useCuriosity } from "@/context/CuriosityProvider";

export function BrainTeaserGame({ items }: { items: BrainTeaserItem[] }) {
  const { hydrated, state, updateArcade } = useCuriosity();
  const [activeIndex, setActiveIndex] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [selected, setSelected] = useState<Record<string, number>>({});

  const current = items[activeIndex];
  const solvedIds = hydrated ? state.arcade.solvedBrainTeasers : [];
  const picked = selected[current.id];
  const isAnswered = picked !== undefined;
  const isCorrect = isAnswered && picked === current.correctIndex;
  const alreadyRecorded = solvedIds.includes(current.id);

  const handleSelect = (optIdx: number) => {
    if (isAnswered) return;
    setSelected((prev) => ({ ...prev, [current.id]: optIdx }));
    if (optIdx === current.correctIndex && !alreadyRecorded) {
      updateArcade((prev) => ({
        ...prev,
        solvedBrainTeasers: prev.solvedBrainTeasers.includes(current.id)
          ? prev.solvedBrainTeasers
          : [...prev.solvedBrainTeasers, current.id],
        totalArcadePoints: prev.totalArcadePoints + 20,
      }));
    }
  };

  const switchPuzzle = (idx: number) => {
    setActiveIndex(idx);
    setShowHint(false);
  };

  return (
    <div className="editorial-card rounded-3xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <div className="flex flex-wrap gap-2">
          {items.map((puzzle, idx) => {
            const solved = solvedIds.includes(puzzle.id);
            const active = idx === activeIndex;
            return (
              <button
                key={puzzle.id}
                type="button"
                onClick={() => switchPuzzle(idx)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "border-[var(--forest)] bg-[var(--forest)] text-[#FAF6EE] dark:text-[#121814]"
                    : solved
                      ? "border-[var(--olive)] bg-[var(--bg-sage-soft)] text-[var(--forest)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-ivory)] text-[var(--ink-secondary)] hover:border-[var(--forest)]"
                }`}
              >
                <span>Puzzle {idx + 1}</span>
                {solved && <span>✓</span>}
              </button>
            );
          })}
        </div>

        <span className="text-xs font-semibold text-[var(--ink-muted)]">
          Solved: {solvedIds.length}/{items.length}
        </span>
      </div>

      <div className="mt-6">
        <h3 className="font-display text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
          {current.title}
        </h3>

        <p className="mt-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-ivory)] p-5 text-base leading-relaxed text-[var(--ink-primary)]">
          {current.riddle}
        </p>

        <div className="mt-3">
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--butter-deep)] hover:underline"
          >
            <Lightbulb className="h-4 w-4" />
            <span>{showHint ? "Hide Hint" : "Need a gentle hint?"}</span>
          </button>

          {showHint && (
            <p className="mt-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-butter-soft)]/70 px-4 py-3 text-sm text-[var(--ink-primary)]">
              <strong className="text-[var(--forest)]">Hint: </strong>
              {current.hint}
            </p>
          )}
        </div>

        <div className="mt-5 grid gap-2.5">
          {current.options.map((opt, idx) => {
            const isPicked = picked === idx;
            const isRightOpt = idx === current.correctIndex;
            let styleClass =
              "border-[var(--border-subtle)] bg-[var(--bg-cream)] hover:border-[var(--forest)] text-[var(--ink-primary)]";
            if (isAnswered) {
              if (isRightOpt) {
                styleClass =
                  "border-[var(--forest)] bg-[var(--bg-sage-soft)] text-[var(--forest)] font-medium";
              } else if (isPicked) {
                styleClass =
                  "border-[var(--terracotta)] bg-[var(--terracotta)]/10 text-[var(--ink-primary)]";
              } else {
                styleClass =
                  "border-[var(--border-subtle)] bg-[var(--bg-ivory)] text-[var(--ink-muted)] opacity-70";
              }
            }

            return (
              <button
                key={opt}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelect(idx)}
                className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm transition-colors ${styleClass}`}
              >
                <span>{opt}</span>
                {isAnswered && isRightOpt && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--forest)]" />
                )}
                {isAnswered && isPicked && !isRightOpt && (
                  <XCircle className="h-5 w-5 shrink-0 text-[var(--terracotta)]" />
                )}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-parchment)]/80 p-5">
            <p className="font-semibold text-[var(--forest)]">
              {isCorrect
                ? alreadyRecorded
                  ? "Still sharp! Puzzle solved."
                  : "Brilliant deduction! (+20 pts)"
                : "Tricky knot—here is how the logic untangles:"}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {current.explanation}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
