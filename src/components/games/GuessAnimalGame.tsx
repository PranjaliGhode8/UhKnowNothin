"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import type { GuessAnimalItem } from "@/types/content";
import { useCuriosity } from "@/context/CuriosityProvider";
import { FactIllustration } from "@/components/illustrations/FactIllustration";

export function GuessAnimalGame({ items }: { items: GuessAnimalItem[] }) {
  const { updateArcade } = useCuriosity();
  const [index, setIndex] = useState(0);
  const [cluesShown, setCluesShown] = useState(1);
  const [selected, setSelected] = useState<string | null>(null);
  const [totalScore, setTotalScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = items[index];
  const answered = selected !== null;
  const isCorrect = answered && selected === current.animal;
  const possiblePoints = cluesShown === 1 ? 30 : cluesShown === 2 ? 20 : 10;

  const handleSelect = (option: string) => {
    if (answered) return;
    setSelected(option);
    if (option === current.animal) {
      setTotalScore((s) => s + possiblePoints);
      updateArcade((prev) => ({
        ...prev,
        guessAnimalPoints: prev.guessAnimalPoints + possiblePoints,
        totalArcadePoints: prev.totalArcadePoints + possiblePoints,
      }));
    }
  };

  const handleNext = () => {
    if (index + 1 >= items.length) {
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setCluesShown(1);
      setSelected(null);
    }
  };

  const handleReset = () => {
    setIndex(0);
    setCluesShown(1);
    setSelected(null);
    setTotalScore(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="editorial-card rounded-3xl p-7 text-center sm:p-10">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--bg-sage-soft)] text-[var(--forest)]">
          <Sparkles className="h-6 w-6" />
        </span>
        <h3 className="font-display mt-4 text-3xl font-bold text-[var(--ink-primary)]">
          Naturalist Expedition Complete!
        </h3>
        <p className="mt-2 text-base text-[var(--ink-secondary)]">
          You earned{" "}
          <strong className="text-[var(--forest)]">{totalScore} points</strong>{" "}
          identifying Earth&apos;s strangest creatures.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--forest)] px-6 py-3 text-sm font-semibold text-[#FAF6EE] dark:text-[#121814]"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Explore Creatures Again</span>
        </button>
      </div>
    );
  }

  return (
    <div className="editorial-card rounded-3xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
        <span className="text-xs font-semibold tracking-wider text-[var(--olive)] uppercase">
          Creature {index + 1} of {items.length}
        </span>
        <div className="flex items-center gap-2 text-xs font-semibold">
          <span className="rounded-full bg-[var(--bg-butter-soft)] px-3 py-1 text-[var(--ink-primary)]">
            Worth: +{possiblePoints} pts
          </span>
          <span className="rounded-full bg-[var(--bg-sage-soft)] px-3 py-1 text-[var(--forest)]">
            Run Score: {totalScore}
          </span>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          <h3 className="font-display text-2xl font-bold text-[var(--ink-primary)]">
            Which mysterious creature am I?
          </h3>

          <div className="space-y-2.5">
            {current.clues.slice(0, cluesShown).map((clue, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-ivory)] p-4 text-sm leading-relaxed text-[var(--ink-primary)]"
              >
                <span className="mr-2 font-semibold text-[var(--forest)]">
                  Clue {idx + 1}:
                </span>
                {clue}
              </div>
            ))}
          </div>

          {!answered && cluesShown < 3 && (
            <button
              type="button"
              onClick={() => setCluesShown((c) => Math.min(3, c + 1))}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-cream)] px-4 py-2 text-xs font-semibold text-[var(--forest)] hover:bg-[var(--bg-butter-soft)]"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>
                Reveal Clue {cluesShown + 1} (reduces reward to{" "}
                {cluesShown === 1 ? "20" : "10"} pts)
              </span>
            </button>
          )}

          <div className="grid gap-2.5 pt-2 sm:grid-cols-2">
            {current.options.map((opt) => {
              const isSelectedOpt = selected === opt;
              const isCorrectOpt = opt === current.animal;
              let btnClass =
                "border-[var(--border-subtle)] bg-[var(--bg-cream)] hover:border-[var(--forest)] text-[var(--ink-primary)]";
              if (answered) {
                if (isCorrectOpt) {
                  btnClass =
                    "border-[var(--forest)] bg-[var(--bg-sage-soft)] text-[var(--forest)] font-semibold";
                } else if (isSelectedOpt) {
                  btnClass =
                    "border-[var(--terracotta)] bg-[var(--terracotta)]/10 text-[var(--ink-primary)]";
                } else {
                  btnClass =
                    "border-[var(--border-subtle)] bg-[var(--bg-ivory)] text-[var(--ink-muted)] opacity-70";
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={answered}
                  onClick={() => handleSelect(opt)}
                  className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm font-medium transition-colors ${btnClass}`}
                >
                  <span>{opt}</span>
                  {answered && isCorrectOpt && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--forest)]" />
                  )}
                  {answered && isSelectedOpt && !isCorrectOpt && (
                    <XCircle className="h-4 w-4 shrink-0 text-[var(--terracotta)]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5">
          {answered ? (
            <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-parchment)]/80 p-4">
              <FactIllustration
                illustrationKey={current.illustrationKey}
                compact
              />
              <div className="mt-3 px-1">
                <p className="font-display text-lg font-bold text-[var(--forest)]">
                  {isCorrect
                    ? `Yes! It's the ${current.animal} (+${possiblePoints} pts)`
                    : `Mystery solved: ${current.animal}`}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {current.funFact}
                </p>
                <p className="mt-1.5 text-xs text-[var(--ink-muted)]">
                  Source: {current.source}
                </p>
                <button
                  type="button"
                  onClick={handleNext}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--forest)] px-5 py-2.5 text-sm font-semibold text-[#FAF6EE] dark:text-[#121814]"
                >
                  <span>
                    {index + 1 >= items.length
                      ? "See Final Score"
                      : "Next Mystery Creature"}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex h-full min-h-[220px] flex-col items-center justify-center rounded-3xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-ivory)] p-6 text-center">
              <Sparkles className="h-8 w-8 text-[var(--butter-deep)]" />
              <p className="font-display mt-3 text-lg font-semibold text-[var(--ink-primary)]">
                Field Sketch Sealed
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                Identify the creature from the clues to reveal its vintage
                naturalist plate and biological secret.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
