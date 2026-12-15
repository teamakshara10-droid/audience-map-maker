import { describe, expect, it } from "vitest";
import { PROMPT_CHALLENGES } from "@/data/learning";
import { PRACTICE_HISTORY_LIMIT, addToHistory, evaluatePrompt, isRepeat, pickStarter, planNextChallenge } from "@/lib/practice";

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

describe("fresh practice challenges", () => {
  const topics = ["privacy", "bias", "fairness", "transparency"];

  it("never picks a topic used in the most recent challenges", () => {
    const recent = [{ topic: "privacy" }, { topic: "bias" }, { topic: "fairness" }];
    for (const roll of [0, 0.3, 0.6, 0.99]) {
      expect(planNextChallenge(topics, recent, () => roll).topic).toBe("transparency");
    }
  });

  it("steps difficulty from easy to medium to hard and back", () => {
    expect(planNextChallenge(topics, []).difficulty).toBe("easy");
    expect(planNextChallenge(topics, [{ difficulty: "easy" }]).difficulty).toBe("medium");
    expect(planNextChallenge(topics, [{ difficulty: "medium" }]).difficulty).toBe("hard");
    expect(planNextChallenge(topics, [{ difficulty: "hard" }]).difficulty).toBe("easy");
  });

  it("treats a reworded copy of a recent scenario as a repeat, but not a different one", () => {
    const recent = ["You want AI to summarize a class group chat that includes a classmate's phone number."];
    expect(isRepeat("You'd like an AI to summarize your class group chat, which includes a classmate's phone number!", recent)).toBe(true);
    expect(isRepeat("A hiring tool ranks applicants lower when they attended a small rural school.", recent)).toBe(false);
  });

  it("keeps only the most recent challenges, newest first, without duplicates", () => {
    let history: Array<{ id: string }> = [];
    for (let index = 0; index < PRACTICE_HISTORY_LIMIT + 3; index += 1) history = addToHistory(history, { id: `c${index}` });
    history = addToHistory(history, { id: "c5" });
    expect(history).toHaveLength(PRACTICE_HISTORY_LIMIT);
    expect(history[0]?.id).toBe("c5");
    expect(history.filter((item) => item.id === "c5")).toHaveLength(1);
  });

  it("falls back to a starter challenge the student has not seen recently", () => {
    const starters = [{ id: "a" }, { id: "b" }, { id: "c" }];
    expect(pickStarter(starters, [{ id: "a" }])?.id).toBe("b");
    expect(pickStarter(starters, [{ id: "c" }, { id: "a" }, { id: "b" }])?.id).toBe("b");
  });
});
