import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { PRACTICE_TOPICS } from "@/data/learning";
import { PRACTICE_HISTORY_LIMIT } from "@/lib/practice";
import { generatePractice } from "./practice-generator.server";

const inputSchema = z
  .object({
    category: z.enum(["prompts", "scenarios"]),
    topic: z.string().max(40),
    difficulty: z.enum(["easy", "medium", "hard"]),
    avoid: z.array(z.string().max(400)).max(PRACTICE_HISTORY_LIMIT),
  })
  .refine((value) => PRACTICE_TOPICS[value.category].includes(value.topic), { message: "Unknown practice topic" });

/** Writes one new practice challenge. Public (the app has no sign-in); the caller only chooses a category, topic and difficulty. */
export const generatePracticeChallenge = createServerFn({ method: "POST" })
  .inputValidator((data) => inputSchema.parse(data))
  .handler(async ({ data }) => generatePractice(data));
