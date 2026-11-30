import type { PromptChallenge } from "@/data/learning";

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
