"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { getLocalDateKey, getPreviousLocalDateKey } from "@/lib/content";

export type ThemeMode = "light" | "dark";

export interface DailyChallengeRecord {
  selectedIndex: number;
  isCorrect: boolean;
  answeredAt: string;
}

export interface QuizScoreRecord {
  bestScore: number;
  totalQuestions: number;
  attempts: number;
  lastPlayedDate: string;
}

export interface ArcadeProgress {
  factOrFictionBest: number;
  guessAnimalPoints: number;
  solvedBrainTeasers: string[];
  wouldYouRatherChoices: Record<string, "A" | "B">;
  guessYearBestRun: number;
  totalArcadePoints: number;
}

export interface CuriosityState {
  streak: number;
  longestStreak: number;
  lastVisitDate: string | null;
  visitedDates: string[];
  savedFactSlugs: string[];
  dailyChallenges: Record<string, DailyChallengeRecord>;
  quizScores: Record<string, QuizScoreRecord>;
  arcade: ArcadeProgress;
  readFactSlugs: string[];
}

const STORAGE_KEY = "uhknownothin_user_state_v1";
const THEME_STORAGE_KEY = "uhknownothin_theme";

const DEFAULT_STATE: CuriosityState = {
  streak: 1,
  longestStreak: 1,
  lastVisitDate: null,
  visitedDates: [],
  savedFactSlugs: [],
  dailyChallenges: {},
  quizScores: {},
  arcade: {
    factOrFictionBest: 0,
    guessAnimalPoints: 0,
    solvedBrainTeasers: [],
    wouldYouRatherChoices: {},
    guessYearBestRun: 0,
    totalArcadePoints: 0,
  },
  readFactSlugs: [],
};

interface CuriosityContextValue {
  hydrated: boolean;
  todayKey: string;
  theme: ThemeMode;
  toggleTheme: () => void;
  state: CuriosityState;
  isBookmarked: (slug: string) => boolean;
  toggleBookmark: (slug: string) => boolean;
  clearBookmarks: () => void;
  markFactRead: (slug: string) => void;
  recordDailyChallenge: (
    challengeKey: string,
    selectedIndex: number,
    isCorrect: boolean
  ) => void;
  recordQuizScore: (
    quizId: string,
    score: number,
    totalQuestions: number
  ) => void;
  updateArcade: (updater: (prev: ArcadeProgress) => ArcadeProgress) => void;
  totalCuriosityPoints: number;
}

const CuriosityContext = createContext<CuriosityContextValue | null>(null);

function parseStoredState(raw: string | null): CuriosityState {
  if (!raw) return DEFAULT_STATE;
  try {
    const parsed = JSON.parse(raw) as Partial<CuriosityState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      arcade: {
        ...DEFAULT_STATE.arcade,
        ...(parsed.arcade ?? {}),
      },
      savedFactSlugs: Array.isArray(parsed.savedFactSlugs)
        ? parsed.savedFactSlugs
        : [],
      visitedDates: Array.isArray(parsed.visitedDates)
        ? parsed.visitedDates
        : [],
      readFactSlugs: Array.isArray(parsed.readFactSlugs)
        ? parsed.readFactSlugs
        : [],
      dailyChallenges:
        parsed.dailyChallenges && typeof parsed.dailyChallenges === "object"
          ? parsed.dailyChallenges
          : {},
      quizScores:
        parsed.quizScores && typeof parsed.quizScores === "object"
          ? parsed.quizScores
          : {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function applyDailyStreakVisit(
  prev: CuriosityState,
  now: Date
): CuriosityState {
  const todayKey = getLocalDateKey(now);
  const yesterdayKey = getPreviousLocalDateKey(now);

  // Never increase the streak more than once on the same calendar day
  if (prev.lastVisitDate === todayKey) {
    return prev;
  }

  const nextStreak =
    prev.lastVisitDate === yesterdayKey ? Math.max(1, prev.streak + 1) : 1;
  const nextLongest = Math.max(prev.longestStreak, nextStreak);
  const visitedSet = new Set(prev.visitedDates);
  visitedSet.add(todayKey);
  const visitedDates = Array.from(visitedSet).sort().slice(-60);

  return {
    ...prev,
    streak: nextStreak,
    longestStreak: nextLongest,
    lastVisitDate: todayKey,
    visitedDates,
  };
}

export function CuriosityProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [hydrated, setHydrated] = useState(false);
  const [todayKey, setTodayKey] = useState("2026-11-25");
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [state, setState] = useState<CuriosityState>(DEFAULT_STATE);

  useEffect(() => {
    const now = new Date();
    const localDay = getLocalDateKey(now);
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    const prefersDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    const resolvedTheme: ThemeMode =
      savedTheme === "dark" || savedTheme === "light"
        ? savedTheme
        : prefersDark
          ? "dark"
          : "light";

    document.documentElement.classList.toggle("dark", resolvedTheme === "dark");

    const loaded = parseStoredState(window.localStorage.getItem(STORAGE_KEY));
    const updatedForToday = applyDailyStreakVisit(loaded, now);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedForToday));
    } catch {
      // Ignore storage quota errors gracefully
    }

    React.startTransition(() => {
      setTodayKey(localDay);
      setTheme(resolvedTheme);
      setState(updatedForToday);
      setHydrated(true);
    });
  }, []);

  const persistState = useCallback(
    (updater: (prev: CuriosityState) => CuriosityState) => {
      setState((prev) => {
        const next = updater(prev);
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage quota errors gracefully
        }
        return next;
      });
    },
    []
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === "light" ? "dark" : "light";
      document.documentElement.classList.toggle("dark", next === "dark");
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const isBookmarked = useCallback(
    (slug: string) => state.savedFactSlugs.includes(slug),
    [state.savedFactSlugs]
  );

  const toggleBookmark = useCallback(
    (slug: string) => {
      let added = false;
      persistState((prev) => {
        const exists = prev.savedFactSlugs.includes(slug);
        added = !exists;
        return {
          ...prev,
          savedFactSlugs: exists
            ? prev.savedFactSlugs.filter((item) => item !== slug)
            : [slug, ...prev.savedFactSlugs],
        };
      });
      return added;
    },
    [persistState]
  );

  const clearBookmarks = useCallback(() => {
    persistState((prev) => ({
      ...prev,
      savedFactSlugs: [],
    }));
  }, [persistState]);

  const markFactRead = useCallback(
    (slug: string) => {
      persistState((prev) => {
        if (prev.readFactSlugs.includes(slug)) return prev;
        return {
          ...prev,
          readFactSlugs: [...prev.readFactSlugs, slug],
        };
      });
    },
    [persistState]
  );

  const recordDailyChallenge = useCallback(
    (challengeKey: string, selectedIndex: number, isCorrect: boolean) => {
      persistState((prev) => {
        if (prev.dailyChallenges[challengeKey]) {
          return prev;
        }
        return {
          ...prev,
          dailyChallenges: {
            ...prev.dailyChallenges,
            [challengeKey]: {
              selectedIndex,
              isCorrect,
              answeredAt: getLocalDateKey(new Date()),
            },
          },
        };
      });
    },
    [persistState]
  );

  const recordQuizScore = useCallback(
    (quizId: string, score: number, totalQuestions: number) => {
      persistState((prev) => {
        const existing = prev.quizScores[quizId];
        return {
          ...prev,
          quizScores: {
            ...prev.quizScores,
            [quizId]: {
              bestScore: Math.max(existing?.bestScore ?? 0, score),
              totalQuestions,
              attempts: (existing?.attempts ?? 0) + 1,
              lastPlayedDate: getLocalDateKey(new Date()),
            },
          },
        };
      });
    },
    [persistState]
  );

  const updateArcade = useCallback(
    (updater: (prev: ArcadeProgress) => ArcadeProgress) => {
      persistState((prev) => ({
        ...prev,
        arcade: updater(prev.arcade),
      }));
    },
    [persistState]
  );

  const totalCuriosityPoints = useMemo(() => {
    const challengePoints =
      Object.values(state.dailyChallenges).filter((c) => c.isCorrect).length *
      15;
    const quizPoints = Object.values(state.quizScores).reduce(
      (sum, q) => sum + q.bestScore * 10,
      0
    );
    return challengePoints + quizPoints + state.arcade.totalArcadePoints;
  }, [state.dailyChallenges, state.quizScores, state.arcade.totalArcadePoints]);

  const value = useMemo<CuriosityContextValue>(
    () => ({
      hydrated,
      todayKey,
      theme,
      toggleTheme,
      state,
      isBookmarked,
      toggleBookmark,
      clearBookmarks,
      markFactRead,
      recordDailyChallenge,
      recordQuizScore,
      updateArcade,
      totalCuriosityPoints,
    }),
    [
      hydrated,
      todayKey,
      theme,
      toggleTheme,
      state,
      isBookmarked,
      toggleBookmark,
      clearBookmarks,
      markFactRead,
      recordDailyChallenge,
      recordQuizScore,
      updateArcade,
      totalCuriosityPoints,
    ]
  );

  return (
    <CuriosityContext.Provider value={value}>
      {children}
    </CuriosityContext.Provider>
  );
}

export function useCuriosity(): CuriosityContextValue {
  const ctx = useContext(CuriosityContext);
  if (!ctx) {
    throw new Error("useCuriosity must be used within a CuriosityProvider");
  }
  return ctx;
}
