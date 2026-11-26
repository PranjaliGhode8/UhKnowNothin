import React from "react";
import type { Metadata } from "next";
import { Award } from "lucide-react";
import { QuizStudio } from "@/components/quiz/QuizStudio";

export const metadata: Metadata = {
  title: "Daily Quizzes — Test Your Curiosity",
  description:
    "Take themed 5-question curiosity quizzes across space mysteries, animal oddities, strange history, and everyday science.",
};

export default function QuizPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <header className="mb-8 max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-butter-soft)] px-3.5 py-1 text-xs font-semibold tracking-wider text-[var(--forest)] uppercase">
          <Award className="h-3.5 w-3.5" />
          <span>Curiosity Quizzes</span>
        </div>
        <h1 className="font-display mt-3 text-4xl font-bold text-[var(--ink-primary)] sm:text-5xl">
          Daily Quizzes
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
          Pick a themed quiz edition, verify what you already know, and uncover
          astonishing explanations saved right to your personal scorebook.
        </p>
      </header>

      <QuizStudio />
    </div>
  );
}
