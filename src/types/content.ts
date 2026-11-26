export type CategorySlug =
  | "brain-teasers"
  | "strange-but-true"
  | "space-mysteries"
  | "human-body-secrets"
  | "a-tiny-history-lesson"
  | "what-if"
  | "animal-kingdom"
  | "everyday-science";

export type DifficultyLevel = "Quick Wonder" | "Deep Dive" | "Mind-Bender";

export interface Category {
  id: string;
  slug: CategorySlug;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  accent: "olive" | "butter" | "forest" | "amber";
}

export interface Fact {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullExplanation: string;
  deepWonder: string;
  category: CategorySlug;
  image: string;
  difficulty: DifficultyLevel;
  readTimeMinutes: number;
  relatedFacts: string[];
  source: string;
  sourceUrl: string;
  publishedDate: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  source: string;
  category: CategorySlug;
}

export interface Quiz {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  badgeTitle: string;
  questions: QuizQuestion[];
}

export interface DailyChallenge {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  source: string;
  category: CategorySlug;
}

export interface QuizzesData {
  dailyChallenges: DailyChallenge[];
  quizzes: Quiz[];
}

export interface FactOrFictionItem {
  id: string;
  statement: string;
  isFact: boolean;
  explanation: string;
  source: string;
  category: CategorySlug;
}

export interface GuessAnimalItem {
  id: string;
  animal: string;
  illustrationKey: string;
  clues: [string, string, string];
  options: [string, string, string, string];
  funFact: string;
  source: string;
}

export interface BrainTeaserItem {
  id: string;
  title: string;
  riddle: string;
  hint: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface WouldYouRatherItem {
  id: string;
  prompt: string;
  optionA: {
    label: string;
    detail: string;
    curiosityNote: string;
  };
  optionB: {
    label: string;
    detail: string;
    curiosityNote: string;
  };
  scienceTieIn: string;
}

export interface GuessYearItem {
  id: string;
  event: string;
  context: string;
  year: number;
  minYear: number;
  maxYear: number;
  explanation: string;
  source: string;
}

export interface GamesData {
  factOrFiction: FactOrFictionItem[];
  guessTheAnimal: GuessAnimalItem[];
  brainTeasers: BrainTeaserItem[];
  wouldYouRather: WouldYouRatherItem[];
  guessTheYear: GuessYearItem[];
}
