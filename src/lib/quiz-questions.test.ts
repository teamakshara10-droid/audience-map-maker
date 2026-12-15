import { describe, expect, it } from "vitest";
import { MODULES } from "@/data/learning";
import { QUESTION_MODULE_IDS, mapQuestionRow, mapQuestionRows } from "@/lib/quiz-questions";

const row = {
  module_id: QUESTION_MODULE_IDS.fundamentals,
  question: "What does a dataset give a model?",
  question_type: "multiple_choice",
  option_a: "Electricity",
  option_b: "Examples to learn from",
  option_c: "A screen",
  option_d: "A password",
  correct_answer: "B",
  explanation: "Models learn patterns from examples.",
  difficulty: "easy",
  points: 10,
  topic: "Data",
};

describe("questions table mapping", () => {
  it("uses the three module IDs the questions are stored under", () => {
    expect(QUESTION_MODULE_IDS).toEqual({
      fundamentals: "e35f044d-9350-44c7-9e44-8c1bb2d738e6",
      tools: "62a04cfc-182c-45ad-9d18-502016b3392f",
      ethics: "808704b9-31b6-4337-9eac-32b478598aa7",
    });
    expect(Object.keys(QUESTION_MODULE_IDS)).toEqual(MODULES.map((module) => module.id));
  });

  it("keeps the question, choices, correct answer, explanation and points", () => {
    expect(mapQuestionRow(row)).toEqual({
      question: "What does a dataset give a model?",
      options: ["Electricity", "Examples to learn from", "A screen", "A password"],
      correctIndex: 1,
      explanation: "Models learn patterns from examples.",
      points: 10,
      topic: "Data",
      difficulty: "easy",
    });
  });

  it("reads the correct answer as a letter, a column name or the answer text", () => {
    expect(mapQuestionRow({ ...row, correct_answer: "option_d" })?.correctIndex).toBe(3);
    expect(mapQuestionRow({ ...row, correct_answer: "a screen" })?.correctIndex).toBe(2);
    expect(mapQuestionRow({ ...row, correct_answer: "a" })?.correctIndex).toBe(0);
  });

  it("handles true/false questions with two choices", () => {
    const mapped = mapQuestionRow({ ...row, question_type: "true_false", option_a: "True", option_b: "False", option_c: null, option_d: null, correct_answer: "False" });
    expect(mapped?.options).toEqual(["True", "False"]);
    expect(mapped?.correctIndex).toBe(1);
  });

  it("skips rows without a usable answer and repeated questions", () => {
    expect(mapQuestionRow({ ...row, correct_answer: "E" })).toBeNull();
    expect(mapQuestionRows([row, { ...row }, { ...row, question: "" }])).toHaveLength(1);
    expect(mapQuestionRows({ message: "error" })).toEqual([]);
  });
});
