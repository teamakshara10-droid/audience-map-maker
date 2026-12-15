import { GatewayError, PaymentRequiredError, RateLimitError, streamResponse } from "@lovable.dev/ai-gateway";
import { z } from "zod";
import {
  MODULES,
  type EthicalScenario,
  type PracticeCategory,
  type PracticeDifficulty,
  type PromptChallenge,
} from "@/data/learning";
import { evaluatePrompt } from "@/lib/practice";

export type GeneratePracticeInput = {
  category: PracticeCategory;
  topic: string;
  difficulty: PracticeDifficulty;
  avoid: string[];
};

export type GeneratePracticeResult =
  | { ok: true; category: "prompts"; challenge: PromptChallenge }
  | { ok: true; category: "scenarios"; challenge: EthicalScenario }
  | { ok: false; reason: "busy" | "credits" | "unavailable" };

const PROMPT_MIN_WORDS = 20;

const promptSchema = z.object({
  title: z.string().min(3).max(80),
  description: z.string().min(40).max(600),
  sampleAnswer: z.string().min(40),
  criteria: z
    .array(
      z.object({
        label: z.string().min(3).max(90),
        hint: z.string().min(3).max(220),
        keywordGroups: z.array(z.array(z.string().min(1)).min(1)).min(1).max(3),
      }),
    )
    .min(2)
    .max(4),
});

const scenarioSchema = z.object({
  title: z.string().min(3).max(80),
  situation: z.string().min(40).max(700),
  options: z
    .array(z.object({ text: z.string().min(3).max(240), feedback: z.string().min(3).max(320), responsible: z.boolean() }))
    .length(4),
  explanation: z.string().min(20).max(600),
});

const str = { type: "string" } as const;
const PROMPT_JSON_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["title", "description", "criteria", "sampleAnswer"],
  properties: {
    title: str,
    description: str,
    criteria: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["label", "hint", "keywordGroups"],
        properties: { label: str, hint: str, keywordGroups: { type: "array", items: { type: "array", items: str } } },
      },
    },
    sampleAnswer: str,
  },
};
const SCENARIO_JSON_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["title", "situation", "options", "explanation"],
  properties: {
    title: str,
    situation: str,
    options: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["text", "feedback", "responsible"],
        properties: { text: str, feedback: str, responsible: { type: "boolean" } },
      },
    },
    explanation: str,
  },
};

function curriculum() {
  return MODULES.map(
    (module) => `${module.title}:\n${module.lessons.map((lesson) => `- ${lesson.title}: ${lesson.keyPoint}`).join("\n")}`,
  ).join("\n\n");
}

const DIFFICULTY_NOTES: Record<PracticeDifficulty, string> = {
  easy: "Easy: one clear issue, familiar school situation, the right approach is fairly direct.",
  medium: "Medium: two things to balance, some realistic detail to sort through.",
  hard: "Hard: a nuanced situation with competing goals where a tempting shortcut looks reasonable at first.",
};

function instructions(input: GeneratePracticeInput) {
  const shared = `You write practice challenges for AIgnite, an AI literacy portal for students in grades 9-12.
Stay strictly within what the AIgnite lessons teach:

${curriculum()}

Rules for every challenge:
- Realistic and relevant to a high school student's life: classes, clubs, sports, part-time jobs, friends, family, college and career planning. Vary the school subject and setting.
- Age-appropriate, encouraging, plain language. No real people, brands of AI tools, or sensitive content.
- Focus concept: "${input.topic}". ${DIFFICULTY_NOTES[input.difficulty]}
- It must be clearly different in situation, wording, and learning objective from the recent challenges listed by the user.`;

  if (input.category === "prompts") {
    return `${shared}

Write one PROMPT WRITING challenge. The student will write a prompt for an AI tool.
- title: short and specific (max 7 words).
- description: 2-3 sentences. Describe the situation and state concretely what the student's prompt must include (specific subject, level, limits, format, and so on), so the requirements can be checked.
- criteria: exactly 3 requirements, each tied to a concrete detail named in the description. label is a short phrase such as "Names the subject and level". hint tells the student exactly what to add.
- keywordGroups: the student's prompt is checked automatically. A requirement is met when, for EVERY group, the lowercased prompt contains AT LEAST ONE of the group's keywords as a substring. Use 1 or 2 groups per requirement, each with 5-8 lowercase alternatives a student would naturally type: synonyms, word stems (e.g. "summar"), digits and spelled-out numbers ("3 ", "three"). Never use a keyword so generic that any prompt matches.
- sampleAnswer: a strong student prompt of 35-60 words that meets every requirement and contains a keyword from every group.`;
  }
  return `${shared}

Write one ETHICAL SCENARIO challenge. The student picks the most responsible next step.
- title: short and specific (max 7 words).
- situation: 2-4 sentences describing a realistic dilemma, written to "you".
- options: exactly 4 plausible next steps of similar length. Exactly one has responsible=true. The others should be tempting but flawed, not silly.
- feedback (per option): one or two sentences speaking to the student, explaining specifically what is good or risky about that choice.
- explanation: 2-3 sentences naming the principle from the lessons and what to do in similar situations.`;
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    const a = copy[index];
    const b = copy[other];
    if (a === undefined || b === undefined) continue;
    copy[index] = b;
    copy[other] = a;
  }
  return copy;
}

const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

/** A student may type "3" where the requirement says "three": accept both. */
function withDigits(group: string[]): string[] {
  const digits = group.flatMap((keyword) => {
    const value = NUMBER_WORDS.indexOf(keyword.trim());
    return value > 0 ? [String(value)] : [];
  });
  return [...new Set([...group, ...digits])];
}

function buildPrompt(raw: unknown, input: GeneratePracticeInput): PromptChallenge {
  const parsed = promptSchema.parse(raw);
  const draft: PromptChallenge = {
    id: `gen-${crypto.randomUUID()}`,
    title: parsed.title.trim(),
    description: parsed.description.trim(),
    minWords: PROMPT_MIN_WORDS,
    topic: input.topic,
    difficulty: input.difficulty,
    criteria: parsed.criteria.map((criterion, index) => ({
      id: `c${index + 1}`,
      label: criterion.label.trim(),
      hint: criterion.hint.trim(),
      keywordGroups: criterion.keywordGroups
        .map((group) => [...new Set(group.map((keyword) => keyword.toLowerCase().replace(/[’]/g, "'")).filter((keyword) => keyword.trim().length > 1))])
        .filter((group) => group.length > 0)
        .map(withDigits),
    })),
  };
  // Keep only requirements the model's own strong answer satisfies, so a good prompt is never marked wrong.
  const check = evaluatePrompt(draft, parsed.sampleAnswer);
  const criteria = draft.criteria.filter(
    (criterion) => criterion.keywordGroups.length > 0 && check.checks.find((item) => item.id === criterion.id)?.passed,
  );
  if (criteria.length < 2) throw new Error("Generated prompt challenge has too few checkable requirements");
  return { ...draft, criteria };
}

function buildScenario(raw: unknown, input: GeneratePracticeInput): EthicalScenario {
  const parsed = scenarioSchema.parse(raw);
  if (parsed.options.filter((option) => option.responsible).length !== 1) {
    throw new Error("Generated scenario needs exactly one responsible option");
  }
  const options = shuffle(parsed.options);
  return {
    id: `gen-${crypto.randomUUID()}`,
    title: parsed.title.trim(),
    situation: parsed.situation.trim(),
    options: options.map((option) => option.text.trim()),
    optionFeedback: options.map((option) => option.feedback.trim()),
    correctIndex: options.findIndex((option) => option.responsible),
    explanation: parsed.explanation.trim(),
    topic: input.topic,
    difficulty: input.difficulty,
  };
}

export async function generatePractice(input: GeneratePracticeInput): Promise<GeneratePracticeResult> {
  const recent = input.avoid.length > 0 ? input.avoid.map((item) => `- ${item}`).join("\n") : "- (none yet)";
  try {
    const stream = await streamResponse({
      model: "openai/gpt-6-astra",
      instructions: instructions(input),
      input: `Recent challenges this student has already seen (do not repeat or closely resemble these):\n${recent}\n\nWrite the new challenge now.`,
      reasoning: { effort: "low" },
      text: {
        format: {
          type: "json_schema",
          name: input.category === "prompts" ? "prompt_challenge" : "ethical_scenario",
          schema: input.category === "prompts" ? PROMPT_JSON_SCHEMA : SCENARIO_JSON_SCHEMA,
          strict: true,
        },
      },
    });
    let text = "";
    for await (const event of stream) {
      if (event.type === "response.output_text.delta") text += event.delta;
    }
    const raw: unknown = JSON.parse(text);
    return input.category === "prompts"
      ? { ok: true, category: "prompts", challenge: buildPrompt(raw, input) }
      : { ok: true, category: "scenarios", challenge: buildScenario(raw, input) };
  } catch (error) {
    if (error instanceof GatewayError) {
      console.error("[practice] generation failed", JSON.stringify(error.toJSON()));
      if (error instanceof PaymentRequiredError) return { ok: false, reason: "credits" };
      if (error instanceof RateLimitError) return { ok: false, reason: "busy" };
    } else {
      console.error("[practice] generated challenge rejected", error instanceof Error ? error.message : error);
    }
    return { ok: false, reason: "unavailable" };
  }
}
