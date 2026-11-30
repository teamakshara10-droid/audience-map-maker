import { describe, expect, it } from "vitest";
import { PROMPT_CHALLENGES } from "@/data/learning";
import { evaluatePrompt } from "@/lib/practice";

describe("prompt practice feedback", () => {
  it("recognizes a prompt that meets every study-plan requirement", () => {
    const challenge = PROMPT_CHALLENGES[0];
    if (!challenge) throw new Error("Missing study challenge");
    const result = evaluatePrompt(
      challenge,
      "Create a seven-day biology study schedule for a grade 10 student. I have 30 minutes each day. Use a table with one topic, a short activity, and a checklist item for each day.",
    );
    expect(result.passed).toBe(true);
    expect(result.checks.every((check) => check.passed)).toBe(true);
  });

  it("gives specific missing-requirement feedback instead of accepting a vague prompt", () => {
    const challenge = PROMPT_CHALLENGES[0];
    if (!challenge) throw new Error("Missing study challenge");
    const result = evaluatePrompt(challenge, "Help me study biology.");
    expect(result.passed).toBe(false);
    expect(result.checks.some((check) => !check.passed && check.hint.includes("seven days"))).toBe(true);
  });
});
