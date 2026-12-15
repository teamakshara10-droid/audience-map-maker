import type { ModuleId, QuizQuestion } from "@/data/learning";

// The user's own Supabase project that holds public.questions. The key is a publishable (anon) key.
export const QUESTIONS_PROJECT_URL = "https://prhygoailwijzqulgmdv.supabase.co";
export const QUESTIONS_PUBLISHABLE_KEY = "sb_publishable_qLKQFwWhY8VnZlmW_F-YhA_MafZyQpp";

export const QUESTION_MODULE_IDS: Record<ModuleId, string> = {
  fundamentals: "e35f044d-9350-44c7-9e44-8c1bb2d738e6",
  tools: "62a04cfc-182c-45ad-9d18-502016b3392f",
  ethics: "808704b9-31b6-4337-9eac-32b478598aa7",
};

const OPTION_KEYS = ["option_a", "option_b", "option_c", "option_d"] as const;

function text(value: unknown) {
  return typeof value === "string" ? value.trim() : typeof value === "number" ? String(value) : "";
}

/** Finds which option a stored correct_answer points at: a letter, "option_b", a 1-based number, or the option text. */
function findCorrectIndex(answer: string, slots: string[], options: string[]) {
  const normalized = answer.toLowerCase();
  const letter = normalized.replace(/^option[\s_-]*/, "").replace(/[).:]$/, "");
  if (/^[a-d]$/.test(letter)) {
    const slotValue = slots[letter.charCodeAt(0) - 97] ?? "";
    return slotValue ? options.indexOf(slotValue) : -1;
  }
  const byText = options.findIndex((option) => option.toLowerCase() === normalized);
  if (byText >= 0) return byText;
  if (/^[1-4]$/.test(normalized)) {
    const slotValue = slots[Number(normalized) - 1] ?? "";
    return slotValue ? options.indexOf(slotValue) : -1;
  }
  return -1;
}

/** Turns one public.questions row into the quiz screen's question shape; null when the row cannot be asked. */
export function mapQuestionRow(row: Record<string, unknown>): QuizQuestion | null {
  const question = text(row["question"]);
  const slots = OPTION_KEYS.map((key) => text(row[key]));
  let options = slots.filter((option) => option.length > 0);
  if (options.length === 0 && /true|false/i.test(text(row["question_type"]))) options = ["True", "False"];
  if (!question || options.length < 2) return null;
  const correctIndex = findCorrectIndex(text(row["correct_answer"]), slots, options);
  if (correctIndex < 0) return null;
  const mapped: QuizQuestion = { question, options, correctIndex, explanation: text(row["explanation"]) };
  const points = Number(row["points"]);
  if (Number.isFinite(points) && points > 0) mapped.points = points;
  const topic = text(row["topic"]);
  if (topic) mapped.topic = topic;
  const difficulty = text(row["difficulty"]);
  if (difficulty) mapped.difficulty = difficulty;
  return mapped;
}

/** Maps rows and drops unusable rows and repeated question text. */
export function mapQuestionRows(rows: unknown): QuizQuestion[] {
  if (!Array.isArray(rows)) return [];
  const seen = new Set<string>();
  const questions: QuizQuestion[] = [];
  for (const row of rows) {
    if (!row || typeof row !== "object") continue;
    const mapped = mapQuestionRow(row as Record<string, unknown>);
    if (!mapped) continue;
    const key = mapped.question.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    questions.push(mapped);
  }
  return questions;
}

/** Reads one module's questions from public.questions by its module_id (read-only). */
export async function fetchModuleQuestions(moduleId: ModuleId): Promise<QuizQuestion[]> {
  const url = `${QUESTIONS_PROJECT_URL}/rest/v1/questions?select=*&module_id=eq.${QUESTION_MODULE_IDS[moduleId]}&order=id`;
  const response = await fetch(url, { headers: { apikey: QUESTIONS_PUBLISHABLE_KEY, Accept: "application/json" } });
  if (!response.ok) throw new Error(`Questions request failed (${response.status})`);
  return mapQuestionRows(await response.json());
}

export function moduleQuestionsQuery(moduleId: ModuleId) {
  return {
    queryKey: ["module-questions", moduleId] as const,
    queryFn: () => fetchModuleQuestions(moduleId),
    staleTime: 5 * 60 * 1000,
    retry: 1,
  };
}
