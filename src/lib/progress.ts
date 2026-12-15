import { ALL_LESSON_IDS, MODULES, type ModuleId } from "@/data/learning";

export const LESSON_XP = 25;
export const QUIZ_XP = 100;
export const PRACTICE_XP = 10;
export const XP_PER_LEVEL = 250;
export const QUIZ_PASS_PERCENT = 75;

export type LearningProgress = {
  completedLessons: string[];
  passedQuizzes: ModuleId[];
  quizScores: Partial<Record<ModuleId, number>>;
  completedPractice: string[];
  /** Practice challenges completed successfully; each earns PRACTICE_XP once. */
  earnedPractice: string[];
};

export const EMPTY_PROGRESS: LearningProgress = {
  completedLessons: [],
  passedQuizzes: [],
  quizScores: {},
  completedPractice: [],
  earnedPractice: [],
};

export function calculateXp(progress: LearningProgress) {
  const lessonCount = new Set(progress.completedLessons.filter((id) => ALL_LESSON_IDS.includes(id))).size;
  const quizCount = new Set(progress.passedQuizzes.filter((id) => MODULES.some((module) => module.id === id))).size;
  const practiceCount = new Set(progress.earnedPractice).size;
  return lessonCount * LESSON_XP + quizCount * QUIZ_XP + practiceCount * PRACTICE_XP;
}

export function getLevel(xp: number) {
  const safeXp = Math.max(0, xp);
  const level = Math.floor(safeXp / XP_PER_LEVEL) + 1;
  const currentLevelXp = safeXp % XP_PER_LEVEL;
  return {
    level,
    currentLevelXp,
    requiredXp: XP_PER_LEVEL,
    remainingXp: XP_PER_LEVEL - currentLevelXp,
    percent: Math.round((currentLevelXp / XP_PER_LEVEL) * 100),
  };
}

export function isModuleComplete(progress: LearningProgress, moduleId: ModuleId) {
  const module = MODULES.find((item) => item.id === moduleId);
  if (!module) return false;
  return (
    module.lessons.every((lesson) => progress.completedLessons.includes(lesson.id)) &&
    progress.passedQuizzes.includes(moduleId)
  );
}

export function getModuleProgress(progress: LearningProgress, moduleId: ModuleId) {
  const module = MODULES.find((item) => item.id === moduleId);
  if (!module) return { completed: 0, total: 0, percent: 0, lessonsComplete: 0, quizPassed: false };
  const lessonsComplete = module.lessons.filter((lesson) => progress.completedLessons.includes(lesson.id)).length;
  const quizPassed = progress.passedQuizzes.includes(moduleId);
  const completed = lessonsComplete + (quizPassed ? 1 : 0);
  const total = module.lessons.length + 1;
  return { completed, total, percent: Math.round((completed / total) * 100), lessonsComplete, quizPassed };
}

export function getOverallProgress(progress: LearningProgress) {
  const validCompletedLessons = new Set(progress.completedLessons.filter((id) => ALL_LESSON_IDS.includes(id))).size;
  const validPassedQuizzes = progress.passedQuizzes.filter((id) => MODULES.some((module) => module.id === id)).length;
  const total = ALL_LESSON_IDS.length + MODULES.length;
  return Math.round(((validCompletedLessons + validPassedQuizzes) / total) * 100);
}

export function getEarnedBadges(progress: LearningProgress) {
  return MODULES.filter((module) => isModuleComplete(progress, module.id)).map((module) => ({
    moduleId: module.id,
    ...module.badge,
  }));
}

export function getContinueModule(progress: LearningProgress) {
  return (
    MODULES.find((module) => !isModuleComplete(progress, module.id)) ??
    MODULES[0]
  );
}

export function normalizeProgress(value: unknown): LearningProgress {
  if (!value || typeof value !== "object") return EMPTY_PROGRESS;
  const input = value as Partial<LearningProgress>;
  const completedLessons = Array.isArray(input.completedLessons)
    ? [...new Set(input.completedLessons.filter((id): id is string => typeof id === "string" && ALL_LESSON_IDS.includes(id)))]
    : [];
  const passedQuizzes = Array.isArray(input.passedQuizzes)
    ? [...new Set(input.passedQuizzes.filter((id): id is ModuleId => typeof id === "string" && MODULES.some((module) => module.id === id)))]
    : [];
  const completedPractice = Array.isArray(input.completedPractice)
    ? [...new Set(input.completedPractice.filter((id): id is string => typeof id === "string"))]
    : [];
  const earnedPractice = Array.isArray(input.earnedPractice)
    ? [...new Set(input.earnedPractice.filter((id): id is string => typeof id === "string"))]
    : [];
  const quizScores: LearningProgress["quizScores"] = {};
  for (const module of MODULES) {
    const score = input.quizScores?.[module.id];
    if (typeof score === "number" && Number.isFinite(score)) {
      quizScores[module.id] = Math.max(0, Math.min(100, Math.round(score)));
    }
  }
  return { completedLessons, passedQuizzes, completedPractice, earnedPractice, quizScores };
}
