import type { PracticeDifficulty, PromptChallenge } from "@/data/learning";

export type PromptFeedback = {
  wordCount: number;
  passed: boolean;
  checks: Array<{ id: string; label: string; hint: string; passed: boolean }>;
};

export function evaluatePrompt(challenge: PromptChallenge, prompt: string): PromptFeedback {
  const normalized = prompt.trim().toLowerCase().replace(/[’]/g, "'");
  const wordCount = normalized ? normalized.split(/\s+/).length : 0;
  const lengthCheck = {
    id: "length",
    label: `Uses at least ${challenge.minWords} words`,
    hint: "Add enough detail to make your request clear.",
    passed: wordCount >= challenge.minWords,
  };
  const checks = challenge.criteria.map((criterion) => ({
    id: criterion.id,
    label: criterion.label,
    hint: criterion.hint,
    passed: criterion.keywordGroups.every((group) => group.some((keyword) => normalized.includes(keyword))),
  }));
  const allChecks = [lengthCheck, ...checks];
  return { wordCount, passed: allChecks.every((check) => check.passed), checks: allChecks };
}

/* ---------- Fresh challenges: variety and repeat avoidance ---------- */

export const PRACTICE_HISTORY_LIMIT = 12;
const SIMILARITY_LIMIT = 0.5;
const DIFFICULTY_ORDER: PracticeDifficulty[] = ["easy", "medium", "hard"];
const STOP_WORDS = new Set(
  "a an and are as at be but by for from has have he her his i if in into is it its of on or she so that the their them then there they this to was were will with you your about after ask asks asked ai which what when who how can not".split(
    " ",
  ),
);

/** A normalized form of a scenario, so reworded copies of the same idea still match. */
export function fingerprint(text: string): string {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 2 && !STOP_WORDS.has(word));
  return [...new Set(words)].sort().join(" ");
}

/** Share of meaningful words two texts have in common, from 0 to 1. */
export function similarity(a: string, b: string): number {
  const first = new Set(fingerprint(a).split(" ").filter(Boolean));
  const second = new Set(fingerprint(b).split(" ").filter(Boolean));
  if (first.size === 0 || second.size === 0) return 0;
  let shared = 0;
  for (const word of first) if (second.has(word)) shared += 1;
  return shared / (first.size + second.size - shared);
}

export function isRepeat(candidate: string, recent: string[]): boolean {
  return recent.some((text) => similarity(candidate, text) >= SIMILARITY_LIMIT);
}

/**
 * Picks the next topic and difficulty: a topic not used in the most recent challenges,
 * and a difficulty one step on from the last one (easy, medium, hard, then easy again).
 */
export function planNextChallenge(
  topics: string[],
  recent: Array<{ topic?: string; difficulty?: PracticeDifficulty }>,
  random: () => number = Math.random,
): { topic: string; difficulty: PracticeDifficulty } {
  const recentTopics = recent.slice(0, Math.max(0, topics.length - 1)).map((item) => item.topic);
  const unused = topics.filter((topic) => !recentTopics.includes(topic));
  const pool = unused.length > 0 ? unused : topics;
  const topic = pool[Math.min(pool.length - 1, Math.floor(random() * pool.length))] ?? "responsible AI use";
  const last = recent[0]?.difficulty;
  const difficulty = last ? (DIFFICULTY_ORDER[(DIFFICULTY_ORDER.indexOf(last) + 1) % DIFFICULTY_ORDER.length] ?? "easy") : "easy";
  return { topic, difficulty };
}

/** Newest first, without duplicates, trimmed to the history limit. */
export function addToHistory<T extends { id: string }>(history: T[], item: T): T[] {
  return [item, ...history.filter((entry) => entry.id !== item.id)].slice(0, PRACTICE_HISTORY_LIMIT);
}

/** A starter challenge the student has not seen recently, or the one seen longest ago. */
export function pickStarter<T extends { id: string }>(starters: T[], history: T[]): T | undefined {
  const seen = history.map((entry) => entry.id);
  const unseen = starters.find((item) => !seen.includes(item.id));
  if (unseen) return unseen;
  return [...starters].sort((a, b) => seen.indexOf(b.id) - seen.indexOf(a.id))[0];
}
