import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { ModuleId } from "@/data/learning";
import {
  EMPTY_PROGRESS,
  QUIZ_PASS_PERCENT,
  calculateXp,
  getLevel,
  normalizeProgress,
  type LearningProgress,
} from "@/lib/progress";

const STORAGE_KEY = "aignite:learning-progress:v1";

type ProgressContextValue = {
  progress: LearningProgress;
  hydrated: boolean;
  xp: number;
  level: ReturnType<typeof getLevel>;
  completeLesson: (lessonId: string) => void;
  recordQuiz: (moduleId: ModuleId, score: number) => void;
  completePractice: (practiceId: string) => void;
  earnPractice: (practiceId: string) => void;
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<LearningProgress>(EMPTY_PROGRESS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setProgress(normalizeProgress(JSON.parse(saved)));
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [hydrated, progress]);

  const completeLesson = useCallback((lessonId: string) => {
    setProgress((current) =>
      current.completedLessons.includes(lessonId)
        ? current
        : { ...current, completedLessons: [...current.completedLessons, lessonId] },
    );
  }, []);

  const recordQuiz = useCallback((moduleId: ModuleId, score: number) => {
    setProgress((current) => {
      const passed = score >= QUIZ_PASS_PERCENT;
      const bestScore = Math.max(current.quizScores[moduleId] ?? 0, score);
      return {
        ...current,
        quizScores: { ...current.quizScores, [moduleId]: bestScore },
        passedQuizzes:
          passed && !current.passedQuizzes.includes(moduleId)
            ? [...current.passedQuizzes, moduleId]
            : current.passedQuizzes,
      };
    });
  }, []);

  const completePractice = useCallback((practiceId: string) => {
    setProgress((current) =>
      current.completedPractice.includes(practiceId)
        ? current
        : { ...current, completedPractice: [...current.completedPractice, practiceId] },
    );
  }, []);

  const earnPractice = useCallback((practiceId: string) => {
    setProgress((current) =>
      current.earnedPractice.includes(practiceId)
        ? current
        : { ...current, earnedPractice: [...current.earnedPractice, practiceId] },
    );
  }, []);

  const xp = calculateXp(progress);
  const level = getLevel(xp);
  const value = useMemo(
    () => ({ progress, hydrated, xp, level, completeLesson, recordQuiz, completePractice, earnPractice }),
    [progress, hydrated, xp, level, completeLesson, recordQuiz, completePractice, earnPractice],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) throw new Error("useProgress must be used inside ProgressProvider");
  return context;
}
