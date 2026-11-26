"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Scale, Sparkles } from "lucide-react";
import type { WouldYouRatherItem } from "@/types/content";
import { useCuriosity } from "@/context/CuriosityProvider";

export function WouldYouRatherGame({
  items,
}: {
  items: WouldYouRatherItem[];
}) {
  const { hydrated, state, updateArcade } = useCuriosity();
  const [index, setIndex] = useState(0);

  const current = items[index];
  const savedChoice = hydrated
    ? state.arcade.wouldYouRatherChoices[current.id]
    : undefined;

  const choose = (pick: "A" | "B") => {
    const isFirstTimeForPrompt = !state.arcade.wouldYouRatherChoices[current.id];
    updateArcade((prev) => ({
      ...prev,
      wouldYouRatherChoices: {
        ...prev.wouldYouRatherChoices,
        [current.id]: pick,
      },
      totalArcadePoints:
        prev.totalArcadePoints + (isFirstTimeForPrompt ? 5 : 0),
    }));
  };

  return (
    <div className="editorial-card rounded-3xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--olive)] uppercase">
          <Scale className="h-4 w-4" />
          Dilemma {index + 1} of {items.length}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            aria-label="Previous dilemma"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-ivory)] text-[var(--ink-primary)] disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            disabled={index + 1 >= items.length}
            onClick={() => setIndex((i) => Math.min(items.length - 1, i + 1))}
            aria-label="Next dilemma"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-ivory)] text-[var(--ink-primary)] disabled:opacity-40"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <h3 className="font-display mt-6 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
        {current.prompt}
      </h3>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {(["A", "B"] as const).map((letter) => {
          const opt = letter === "A" ? current.optionA : current.optionB;
          const isPicked = savedChoice === letter;

          return (
            <button
              key={letter}
              type="button"
              onClick={() => choose(letter)}
              className={`flex h-full flex-col justify-between rounded-3xl border p-5 text-left transition-all ${
                isPicked
                  ? "border-[var(--forest)] bg-[var(--bg-butter-soft)] ring-1 ring-[var(--forest)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-ivory)] hover:border-[var(--forest)] hover:bg-[var(--bg-cream)]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[var(--bg-sage-soft)] px-2.5 py-0.5 text-xs font-bold text-[var(--forest)]">
                    Option {letter}
                  </span>
                  {isPicked && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--forest)]">
                      <Check className="h-3.5 w-3.5" />
                      Your Choice
                    </span>
                  )}
                </div>

                <h4 className="font-display mt-3 text-xl font-bold text-[var(--ink-primary)]">
                  {opt.label}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {opt.detail}
                </p>
              </div>

              {savedChoice && (
                <div className="mt-4 border-t border-[var(--border-subtle)] pt-3 text-xs leading-relaxed text-[var(--ink-primary)]">
                  <strong className="text-[var(--forest)]">
                    Curiosity note:{" "}
                  </strong>
                  {opt.curiosityNote}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {savedChoice && (
        <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-parchment)]/80 p-4">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--forest)] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[var(--butter-deep)]" />
            <span>Science &amp; Wonder Tie-In</span>
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {current.scienceTieIn}
          </p>
        </div>
      )}
    </div>
  );
}
