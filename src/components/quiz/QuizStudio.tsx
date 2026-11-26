"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import { getAllCategories, getAllQuizzes } from "@/lib/content";
import { useCuriosity } from "@/context/CuriosityProvider";
import { ScholarCat, CatPawStamp } from "@/components/illustrations/PlayfulCats";

export function QuizStudio() {
  const quizzes = useMemo(() => getAllQuizzes(), []);
  const categories = useMemo(() => getAllCategories(), []);
  const categoryNameMap = useMemo(
    () => new Map(categories.map((c) => [c.slug, c.name])),
    [categories]
  );

  const { hydrated, state, recordQuizScore } = useCuriosity();

  const [activeQuizId, setActiveQuizId] = useState(quizzes[0].id);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [runCorrect, setRunCorrect] = useState(0);
  const [completed, setCompleted] = useState(false);

  const activeQuiz = useMemo(
    () => quizzes.find((q) => q.id === activeQuizId) ?? quizzes[0],
    [activeQuizId, quizzes]
  );

  const currentQuestion = activeQuiz.questions[questionIdx];
  const answered = selectedOpt !== null;
  const isCorrect = answered && selectedOpt === currentQuestion.correctIndex;

  const selectQuiz = (quizId: string) => {
    setActiveQuizId(quizId);
    setQuestionIdx(0);
    setSelectedOpt(null);
    setRunCorrect(0);
    setCompleted(false);
  };

  const handleChoose = (idx: number) => {
    if (answered) return;
    setSelectedOpt(idx);
    if (idx === currentQuestion.correctIndex) {
      setRunCorrect((c) => c + 1);
    }
  };

  const handleNext = () => {
    if (questionIdx + 1 >= activeQuiz.questions.length) {
      setCompleted(true);
      recordQuizScore(activeQuiz.id, runCorrect, activeQuiz.questions.length);
    } else {
      setQuestionIdx((i) => i + 1);
      setSelectedOpt(null);
    }
  };

  const handleRestart = () => {
    setQuestionIdx(0);
    setSelectedOpt(null);
    setRunCorrect(0);
    setCompleted(false);
  };

  const getRankLabel = (score: number, total: number) => {
    const ratio = score / total;
    if (ratio === 1) return activeQuiz.badgeTitle;
    if (ratio >= 0.8) return "Almanac Scholar";
    if (ratio >= 0.6) return "Keen Observer";
    return "Apprentice Wonderer";
  };

  const savedScores = hydrated ? state.quizScores : {};

  return (
    <div className="space-y-8">
      {/* Quiz Selector Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {quizzes.map((quiz) => {
          const isCurrent = quiz.id === activeQuiz.id;
          const record = savedScores[quiz.id];

          return (
            <button
              key={quiz.id}
              type="button"
              onClick={() => selectQuiz(quiz.id)}
              className={`flex flex-col justify-between rounded-3xl border p-5 text-left transition-all ${
                isCurrent
                  ? "border-[var(--forest)] bg-[var(--bg-butter-soft)] shadow-xs ring-1 ring-[var(--forest)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-cream)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-parchment)]/55"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-wider text-[var(--olive)] uppercase">
                    <Clock className="h-3 w-3" />
                    {quiz.estimatedMinutes} min
                  </span>
                  {record && (
                    <span className="rounded-full bg-[var(--bg-sage-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--forest)]">
                      Best: {record.bestScore}/{record.totalQuestions}
                    </span>
                  )}
                </div>
                <h2 className="font-display mt-2.5 text-lg font-bold text-[var(--ink-primary)]">
                  {quiz.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {quiz.subtitle}
                </p>
              </div>

              <span className="mt-3 text-xs font-semibold text-[var(--forest)]">
                {quiz.questions.length} questions
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Quiz Panel */}
      {completed ? (
        <div className="editorial-card rounded-[2rem] p-8 text-center sm:p-12">
          {/* Scholar cat celebrating with the learner */}
          <div className="flex justify-center mb-3">
            <ScholarCat />
          </div>

          <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-butter-soft)]">
            <Award className="h-8 w-8 text-[var(--butter-deep)]" />
          </div>

          <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-[var(--olive)] uppercase">
            Quiz Completed · Rank Earned
            <CatPawStamp className="h-3.5 w-3.5" color="var(--butter-deep)" />
          </p>
          <h3 className="font-display mt-1 text-3xl font-bold text-[var(--ink-primary)] sm:text-4xl">
            {getRankLabel(runCorrect, activeQuiz.questions.length)}
          </h3>
          <p className="mt-3 text-lg text-[var(--ink-secondary)]">
            You answered{" "}
            <strong className="text-[var(--forest)]">
              {runCorrect} out of {activeQuiz.questions.length}
            </strong>{" "}
            correctly in <em>{activeQuiz.title}</em>.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--forest)] px-6 py-3 text-sm font-semibold text-[#FAF6EE] dark:text-[#121814]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Retake This Quiz</span>
            </button>
            <Link
              href="/play"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-cream)] px-6 py-3 text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-parchment)]"
            >
              <span>Explore Arcade Games</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="editorial-card rounded-[2rem] p-6 sm:p-8 lg:p-10">
          {/* Progress Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-semibold tracking-wider text-[var(--olive)] uppercase">
                {activeQuiz.title}
              </span>
              <p className="mt-0.5 text-sm font-medium text-[var(--ink-muted)]">
                Question {questionIdx + 1} of {activeQuiz.questions.length}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-sage-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--forest)]">
                {categoryNameMap.get(currentQuestion.category) ??
                  currentQuestion.category}
              </span>
              <span className="rounded-full bg-[var(--bg-butter-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--ink-primary)]">
                Score: {runCorrect}
              </span>
            </div>
          </div>

          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-parchment)]">
            <div
              className="h-full rounded-full bg-[var(--forest)] transition-all duration-300"
              style={{
                width: `${
                  ((questionIdx + (answered ? 1 : 0)) /
                    activeQuiz.questions.length) *
                  100
                }%`,
              }}
            />
          </div>

          <h3 className="font-display mt-7 text-2xl leading-snug font-bold text-[var(--ink-primary)] sm:text-3xl">
            {currentQuestion.question}
          </h3>

          <div className="mt-6 space-y-3">
            {currentQuestion.options.map((opt, idx) => {
              const isSelectedOpt = selectedOpt === idx;
              const isRightOpt = idx === currentQuestion.correctIndex;

              let btnClass =
                "border-[var(--border-subtle)] bg-[var(--bg-ivory)] text-[var(--ink-primary)] hover:border-[var(--forest)]";
              if (answered) {
                if (isRightOpt) {
                  btnClass =
                    "border-[var(--forest)] bg-[var(--bg-sage-soft)] text-[var(--forest)] font-medium";
                } else if (isSelectedOpt) {
                  btnClass =
                    "border-[var(--terracotta)] bg-[var(--terracotta)]/10 text-[var(--ink-primary)]";
                } else {
                  btnClass =
                    "border-[var(--border-subtle)] bg-[var(--bg-ivory)]/60 text-[var(--ink-muted)] opacity-70";
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={answered}
                  onClick={() => handleChoose(idx)}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-5 py-4 text-left text-sm transition-colors sm:text-base ${btnClass}`}
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-current/25 text-xs font-semibold">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </span>
                  {answered && isRightOpt && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--forest)]" />
                  )}
                  {answered && isSelectedOpt && !isRightOpt && (
                    <XCircle className="h-5 w-5 shrink-0 text-[var(--terracotta)]" />
                  )}
                </button>
              );
            })}
          </div>

          {answered && (
            <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-parchment)]/80 p-5">
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--forest)]">
                <Sparkles className="h-4 w-4 text-[var(--butter-deep)]" />
                <span>
                  {isCorrect
                    ? "Correct!"
                    : "Surprising, isn't it? Here's the story:"}
                </span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {currentQuestion.explanation}
              </p>
              <p className="mt-2 text-xs text-[var(--ink-muted)]">
                Source: {currentQuestion.source}
              </p>

              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--forest)] px-6 py-2.5 text-sm font-semibold text-[#FAF6EE] dark:text-[#121814]"
                >
                  <span>
                    {questionIdx + 1 >= activeQuiz.questions.length
                      ? "Finish & View Scorecard"
                      : "Next Question"}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
