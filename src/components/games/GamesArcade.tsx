"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Brain,
  CalendarClock,
  CheckSquare,
  Feather,
  Scale,
} from "lucide-react";
import { getGamesData } from "@/lib/content";
import { useCuriosity } from "@/context/CuriosityProvider";
import { FactOrFictionGame } from "@/components/games/FactOrFictionGame";
import { GuessAnimalGame } from "@/components/games/GuessAnimalGame";
import { BrainTeaserGame } from "@/components/games/BrainTeaserGame";
import { WouldYouRatherGame } from "@/components/games/WouldYouRatherGame";
import { GuessYearGame } from "@/components/games/GuessYearGame";

type GameTab =
  | "fact-or-fiction"
  | "guess-the-animal"
  | "daily-brain-teaser"
  | "would-you-rather"
  | "guess-the-year";

const GAME_TABS: {
  id: GameTab;
  title: string;
  tagline: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "fact-or-fiction",
    title: "Fact or Fiction?",
    tagline: "Separate verified wonders from famous myths",
    icon: CheckSquare,
  },
  {
    id: "guess-the-animal",
    title: "Guess the Animal",
    tagline: "Three progressive field-notes clues",
    icon: Feather,
  },
  {
    id: "daily-brain-teaser",
    title: "Daily Brain Teaser",
    tagline: "Logic riddles & counterintuitive math",
    icon: Brain,
  },
  {
    id: "would-you-rather",
    title: "Would You Rather?",
    tagline: "Science & historical thought dilemmas",
    icon: Scale,
  },
  {
    id: "guess-the-year",
    title: "Guess the Year",
    tagline: "Place surprising milestones on the timeline",
    icon: CalendarClock,
  },
];

export function GamesArcade() {
  const games = useMemo(() => getGamesData(), []);
  const { hydrated, state, totalCuriosityPoints } = useCuriosity();
  const [activeTab, setActiveTab] = useState<GameTab>("fact-or-fiction");

  const arcadePoints = hydrated ? state.arcade.totalArcadePoints : 0;

  return (
    <div className="space-y-8">
      {/* Scoreboard Strip */}
      <div className="editorial-card flex flex-col justify-between gap-4 rounded-3xl p-5 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-butter-soft)]">
            <Award className="h-6 w-6 text-[var(--butter-deep)]" />
          </div>
          <div>
            <p className="text-xs font-semibold tracking-wider text-[var(--olive)] uppercase">
              Curiosity Parlor Scoreboard
            </p>
            <p className="font-display text-2xl font-bold text-[var(--ink-primary)]">
              {arcadePoints} Arcade Points · {totalCuriosityPoints} Total
            </p>
          </div>
        </div>

        <Link
          href="/quiz"
          className="inline-flex items-center gap-2 self-start rounded-full border border-[var(--border-strong)] bg-[var(--bg-sage-soft)] px-4 py-2 text-xs font-semibold text-[var(--forest)] transition-colors hover:bg-[var(--butter)]/40 sm:self-center"
        >
          <span>Looking for Daily Quizzes?</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* 5 Game Selector Cards */}
      <div
        role="tablist"
        aria-label="Choose an interactive game"
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
      >
        {GAME_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-3xl border p-4 text-left transition-all ${
                active
                  ? "border-[var(--forest)] bg-[var(--bg-butter-soft)] shadow-xs ring-1 ring-[var(--forest)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-cream)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-parchment)]/50"
              }`}
            >
              <span
                className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${
                  active
                    ? "bg-[var(--forest)] text-[#FAF6EE] dark:text-[#121814]"
                    : "bg-[var(--bg-sage-soft)] text-[var(--forest)]"
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <h2 className="font-display mt-3 text-base font-bold text-[var(--ink-primary)]">
                {tab.title}
              </h2>
              <p className="mt-1 text-xs leading-snug text-[var(--ink-secondary)]">
                {tab.tagline}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Game Viewport */}
      <div>
        {activeTab === "fact-or-fiction" && (
          <FactOrFictionGame items={games.factOrFiction} />
        )}
        {activeTab === "guess-the-animal" && (
          <GuessAnimalGame items={games.guessTheAnimal} />
        )}
        {activeTab === "daily-brain-teaser" && (
          <BrainTeaserGame items={games.brainTeasers} />
        )}
        {activeTab === "would-you-rather" && (
          <WouldYouRatherGame items={games.wouldYouRather} />
        )}
        {activeTab === "guess-the-year" && (
          <GuessYearGame items={games.guessTheYear} />
        )}
      </div>
    </div>
  );
}
