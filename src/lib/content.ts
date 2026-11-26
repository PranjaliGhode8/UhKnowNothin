import categoriesJson from "@/data/categories.json";
import factsJson from "@/data/facts.json";
import quizzesJson from "@/data/quizzes.json";
import gamesJson from "@/data/games.json";
import type {
  Category,
  CategorySlug,
  DailyChallenge,
  Fact,
  GamesData,
  Quiz,
  QuizzesData,
} from "@/types/content";

const categories = categoriesJson as Category[];
const facts = factsJson as Fact[];
const quizzesData = quizzesJson as QuizzesData;
const gamesData = gamesJson as GamesData;

const ANCHOR_DATE_UTC_MS = Date.UTC(2026, 10, 25); // 2026-11-25

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getPreviousLocalDateKey(date: Date = new Date()): string {
  const prev = new Date(date.getFullYear(), date.getMonth(), date.getDate() - 1);
  return getLocalDateKey(prev);
}

export function getDaysSinceAnchor(dateKey: string): number {
  const parts = dateKey.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return 0;
  }
  const [year, month, day] = parts;
  const targetUtcMs = Date.UTC(year, month - 1, day);
  return Math.round((targetUtcMs - ANCHOR_DATE_UTC_MS) / 86_400_000);
}

export function getAllCategories(): Category[] {
  return categories;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function getAllFacts(): Fact[] {
  return facts;
}

export function getFactBySlug(slug: string): Fact | undefined {
  return facts.find((fact) => fact.slug === slug);
}

export function getFactsByCategory(categorySlug: CategorySlug): Fact[] {
  return facts.filter((fact) => fact.category === categorySlug);
}

export function getCategoryFactCounts(): Record<CategorySlug, number> {
  const counts = {} as Record<CategorySlug, number>;
  for (const cat of categories) {
    counts[cat.slug] = 0;
  }
  for (const fact of facts) {
    counts[fact.category] = (counts[fact.category] ?? 0) + 1;
  }
  return counts;
}

export function getRelatedFacts(fact: Fact): Fact[] {
  const bySlug = new Map(facts.map((f) => [f.slug, f]));
  const related = fact.relatedFacts
    .map((slug) => bySlug.get(slug))
    .filter((item): item is Fact => Boolean(item && item.slug !== fact.slug));

  if (related.length >= 3) {
    return related.slice(0, 3);
  }

  for (const candidate of facts) {
    if (
      candidate.slug !== fact.slug &&
      !related.some((r) => r.slug === candidate.slug)
    ) {
      related.push(candidate);
      if (related.length >= 3) break;
    }
  }
  return related;
}

export function getDailyFeaturedFact(dateKey: string = "2026-11-25"): Fact {
  const offset = getDaysSinceAnchor(dateKey);
  const index = ((offset % facts.length) + facts.length) % facts.length;
  return facts[index] ?? facts[0];
}

export function getDailyChallenge(dateKey: string = "2026-11-25"): DailyChallenge {
  const pool = quizzesData.dailyChallenges;
  const offset = getDaysSinceAnchor(dateKey);
  const index = ((offset % pool.length) + pool.length) % pool.length;
  return pool[index] ?? pool[0];
}

export function getAllQuizzes(): Quiz[] {
  return quizzesData.quizzes;
}

export function getQuizzesData(): QuizzesData {
  return quizzesData;
}

export function getGamesData(): GamesData {
  return gamesData;
}

export function searchFacts(query: string, category?: string): Fact[] {
  const q = query.trim().toLowerCase();
  return facts.filter((fact) => {
    const matchesCategory = !category || category === "all" || fact.category === category;
    if (!matchesCategory) return false;
    if (!q) return true;
    return (
      fact.title.toLowerCase().includes(q) ||
      fact.shortDescription.toLowerCase().includes(q) ||
      fact.fullExplanation.toLowerCase().includes(q) ||
      fact.source.toLowerCase().includes(q) ||
      fact.category.replace(/-/g, " ").includes(q)
    );
  });
}
