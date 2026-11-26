import React from "react";
import type { Metadata } from "next";
import { Gamepad2 } from "lucide-react";
import { GamesArcade } from "@/components/games/GamesArcade";

export const metadata: Metadata = {
  title: "Play — Interactive Curiosity Games",
  description:
    "Play Fact or Fiction, Guess the Animal, Daily Brain Teaser, Would You Rather, and Guess the Year—all built around verified science and history.",
};

export default function PlayPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <header className="mb-8 max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-sage-soft)] px-3.5 py-1 text-xs font-semibold tracking-wider text-[var(--forest)] uppercase">
          <Gamepad2 className="h-3.5 w-3.5" />
          <span>Interactive Parlor</span>
        </div>
        <h1 className="font-display mt-3 text-4xl font-bold text-[var(--ink-primary)] sm:text-5xl">
          Play With Curiosity
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
          Five interactive games designed to surprise your intuition—with every
          answer backed by real research and museum archives.
        </p>
      </header>

      <GamesArcade />
    </div>
  );
}
