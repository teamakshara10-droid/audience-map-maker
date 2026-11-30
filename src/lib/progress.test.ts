import { describe, expect, it } from "vitest";
import { MODULES } from "@/data/learning";
import {
  EMPTY_PROGRESS,
  calculateXp,
  getEarnedBadges,
  getLevel,
  getOverallProgress,
  isModuleComplete,
  type LearningProgress,
} from "@/lib/progress";

function completeModule(moduleIndex: number): LearningProgress {
  const module = MODULES[moduleIndex];
  if (!module) throw new Error("Missing test module");
  return {
    completedLessons: module.lessons.map((lesson) => lesson.id),
    passedQuizzes: [module.id],
    quizScores: { [module.id]: 100 },
    completedPractice: [],
  };
}

describe("AIgnite learning rules", () => {
  it("provides exactly the three required learning modules", () => {
    expect(MODULES.map((module) => module.title)).toEqual([
      "AI Fundamentals",
      "AI Tools & Techniques",
      "Ethical AI",
    ]);
  });

  it("awards XP once per completed lesson and passed quiz", () => {
    const progress = completeModule(0);
    const duplicate = {
      ...progress,
      completedLessons: [...progress.completedLessons, ...progress.completedLessons],
      passedQuizzes: [...progress.passedQuizzes, ...progress.passedQuizzes],
    };
    expect(calculateXp(duplicate)).toEqual(calculateXp(progress));
    expect(calculateXp(progress)).toBe(200);
  });

  it("awards AI Explorer only after every Fundamentals lesson and its quiz", () => {
    const progress = completeModule(0);
    expect(isModuleComplete(progress, "fundamentals")).toBe(true);
    expect(getEarnedBadges(progress).map((badge) => badge.name)).toEqual(["AI Explorer"]);
    expect(isModuleComplete({ ...progress, passedQuizzes: [] }, "fundamentals")).toBe(false);
  });

  it("tracks overall progress across lessons and module quizzes", () => {
    expect(getOverallProgress(EMPTY_PROGRESS)).toBe(0);
    expect(getOverallProgress(completeModule(0))).toBe(29);
  });

  it("advances levels using earned XP", () => {
    expect(getLevel(0).level).toBe(1);
    expect(getLevel(250).level).toBe(2);
  });
});
