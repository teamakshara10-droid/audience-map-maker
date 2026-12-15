# AIgnite project rules

- Learning content (modules, lessons, quizzes, practice items) lives in `src/data/learning.ts`; screens render from it. Why: one place to edit copy, and progress math derives from it.
- XP, level, completion and badge rules are pure functions in `src/lib/progress.ts`, prompt feedback in `src/lib/practice.ts`, each with a test beside it (`bun run test`). Why: rules stay testable without the UI.
- Learner progress is stored in the browser only, through `src/contexts/ProgressContext.tsx` (read in an effect, never during render). Why: the app has no sign-in; SSR must not touch storage.
- The app shell with the four-item navigation is `src/routes/_app.tsx`; add no further top-level destinations without the user asking. Why: the brief fixes navigation to four items.
- Colors come from tokens in `src/styles.css` (including `module-*`, `hero-*`, `sidebar-*`, `success-*`); no hard-coded color utilities in components. Why: one cohesive palette.
- `src/routes/lovable/email/*` and `src/lib/email-templates/*` are platform email scaffolding kept from the template; leave them unless email is being changed.
- Module quiz questions are read (read-only) from the user's own Supabase project's `public.questions` by `module_id`, through `src/lib/quiz-questions.ts`; the built-in `quiz` arrays in `src/data/learning.ts` are only the fallback when none load. Why: the user's table is the source of truth and must never be written to or copied.
- Practice challenges are written on request by `src/lib/practice.functions.ts` (server function, AI Gateway via `practice-generator.server.ts`); topic rotation, difficulty steps and repeat detection are pure functions in `src/lib/practice.ts`. Why: AI calls stay on the server, variety rules stay testable.
- Recent practice challenges are kept in the browser per category by `usePracticeFeed` in `src/routes/_app/practice.tsx`; `PROMPT_CHALLENGES` / `ETHICAL_SCENARIOS` in `src/data/learning.ts` are only the fallback when generation fails. Why: no sign-in, and Practice must still work when the AI call fails.
- A generated prompt challenge ships its own keyword requirements and is checked on the device by `evaluatePrompt`; student text is never sent to the AI. Why: the user chose instant checklist feedback.
