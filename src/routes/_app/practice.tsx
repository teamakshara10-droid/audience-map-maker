import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Check, CheckCircle2, Lightbulb, LoaderCircle, MessageSquareText, Scale, Send, Sparkles, XCircle, Zap } from "lucide-react";
import { useProgress } from "@/contexts/ProgressContext";
import {
  ETHICAL_SCENARIOS,
  PRACTICE_TOPICS,
  PROMPT_CHALLENGES,
  type EthicalScenario,
  type PracticeCategory,
  type PracticeDifficulty,
  type PromptChallenge,
} from "@/data/learning";
import { addToHistory, evaluatePrompt, isRepeat, pickStarter, planNextChallenge, type PromptFeedback } from "@/lib/practice";
import { generatePracticeChallenge } from "@/lib/practice.functions";
import { PRACTICE_XP } from "@/lib/progress";

export const Route = createFileRoute("/_app/practice")({
  component: PracticePage,
  head: () => ({
    meta: [
      { title: "AI Practice — AIgnite" },
      { name: "description", content: "Practice writing effective AI prompts and making responsible choices with fresh challenges and immediate feedback." },
      { property: "og:title", content: "Interactive AI practice — AIgnite" },
      { property: "og:description", content: "Try prompt-writing challenges and ethical AI scenarios with clear, immediate feedback." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

type PracticeItem = { id: string; title: string; topic?: string; difficulty?: PracticeDifficulty };
type GenerateResult = Awaited<ReturnType<typeof generatePracticeChallenge>>;

type Feed<T extends PracticeItem> = {
  items: T[];
  active: T | undefined;
  loading: boolean;
  notice: string | null;
  ready: boolean;
  select: (id: string) => void;
  startNew: () => void;
};

const NOTICES: Record<"busy" | "credits" | "unavailable", string> = {
  busy: "The challenge writer is busy right now, so here is one from the starter set. Try a new challenge again in a moment.",
  credits: "New challenges are paused because the app is out of AI credits, so here is one from the starter set.",
  unavailable: "A new challenge couldn't be created just now, so here is one from the starter set. Try again in a moment.",
};

/**
 * Keeps one category's recent challenges on this device and asks for a new one on request.
 * `pick` returns the challenge from a result of the right category, and `textOf` the text used to spot repeats.
 */
function usePracticeFeed<T extends PracticeItem>(
  category: PracticeCategory,
  starters: T[],
  pick: (result: GenerateResult) => T | null,
  textOf: (item: T) => string,
): Feed<T> {
  const storageKey = `aignite:practice-history:${category}:v1`;
  const generate = useServerFn(generatePracticeChallenge);
  const [items, setItems] = useState<T[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const busy = useRef(false);

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(window.localStorage.getItem(storageKey) ?? "[]");
      if (Array.isArray(saved)) {
        const valid = saved.filter((item): item is T => Boolean(item) && typeof item === "object" && typeof (item as PracticeItem).id === "string" && typeof (item as PracticeItem).title === "string");
        setItems(valid);
        setActiveId(valid[0]?.id ?? null);
      }
    } catch {
      window.localStorage.removeItem(storageKey);
    } finally {
      setReady(true);
    }
  }, [storageKey]);

  useEffect(() => {
    if (ready) window.localStorage.setItem(storageKey, JSON.stringify(items));
  }, [ready, items, storageKey]);

  const show = useCallback((item: T) => {
    setItems((current) => addToHistory(current, item));
    setActiveId(item.id);
  }, []);

  const startNew = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    setLoading(true);
    setNotice(null);
    const plan = planNextChallenge(PRACTICE_TOPICS[category], items);
    const recentTexts = items.map(textOf);
    const avoid = items.map((item) => `${item.title} (${item.topic ?? "general"}): ${textOf(item)}`.slice(0, 400));
    let reason: keyof typeof NOTICES = "unavailable";
    try {
      let fresh: T | null = null;
      // A second try only when the first result is too close to something recently seen.
      for (let attempt = 0; attempt < 2; attempt += 1) {
        const result = await generate({ data: { category, ...plan, avoid } });
        if (!result.ok) {
          reason = result.reason;
          break;
        }
        fresh = pick(result);
        if (!fresh || !isRepeat(textOf(fresh), recentTexts)) break;
      }
      if (fresh) {
        show(fresh);
        return;
      }
    } catch {
      reason = "unavailable";
    } finally {
      busy.current = false;
      setLoading(false);
    }
    const starter = pickStarter(starters, items);
    if (starter) show(starter);
    setNotice(NOTICES[reason]);
  }, [category, generate, items, pick, show, starters, textOf]);

  return {
    items,
    active: items.find((item) => item.id === activeId),
    loading,
    notice,
    ready,
    select: setActiveId,
    startNew: () => void startNew(),
  };
}

const pickPrompt = (result: GenerateResult) => (result.ok && result.category === "prompts" ? result.challenge : null);
const pickScenario = (result: GenerateResult) => (result.ok && result.category === "scenarios" ? result.challenge : null);
const promptText = (item: PromptChallenge) => item.description;
const scenarioText = (item: EthicalScenario) => item.situation;

function PracticePage() {
  const [mode, setMode] = useState<"prompts" | "scenarios">("prompts");
  const { progress } = useProgress();
  const prompts = usePracticeFeed("prompts", PROMPT_CHALLENGES, pickPrompt, promptText);
  const scenarios = usePracticeFeed("scenarios", ETHICAL_SCENARIOS, pickScenario, scenarioText);
  const completed = progress.earnedPractice.length;

  return (
    <div className="page-enter">
      <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div><p className="text-eyebrow text-primary">Practice</p><h1 className="mt-2 text-3xl sm:text-4xl">Learn by making a choice.</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">A fresh challenge every time—no complicated games, just useful practice and instant, specific feedback.</p></div>
        <div className="shrink-0 rounded-xl border border-border bg-card px-4 py-3 text-sm shadow-sm"><span className="font-bold text-primary">{completed}</span><span className="ml-2 text-muted-foreground">{completed === 1 ? "challenge" : "challenges"} completed · +{PRACTICE_XP} XP each</span></div>
      </header>

      <div className="mt-7 inline-flex rounded-xl border border-border bg-card p-1 shadow-sm" role="tablist" aria-label="Practice type">
        <button role="tab" aria-selected={mode === "prompts"} onClick={() => setMode("prompts")} className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition ${mode === "prompts" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}><MessageSquareText className="size-4" /> Prompt writing</button>
        <button role="tab" aria-selected={mode === "scenarios"} onClick={() => setMode("scenarios")} className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition ${mode === "scenarios" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}><Scale className="size-4" /> Ethical scenarios</button>
      </div>

      <div className="mt-6" role="tabpanel">
        {mode === "prompts" ? (
          <PracticeLayout feed={prompts} listLabel="Recent prompt challenges" newLabel="New challenge" intro="Get a new prompt-writing situation based on what you have learned. Each one is different from the ones you tried recently.">
            {(challenge) => <PromptChallengeCard key={challenge.id} challenge={challenge} onNext={prompts.startNew} loading={prompts.loading} />}
          </PracticeLayout>
        ) : (
          <PracticeLayout feed={scenarios} listLabel="Recent scenarios" newLabel="New scenario" intro="Get a new real-life situation about using AI responsibly. Each one is different from the ones you tried recently.">
            {(scenario) => <ScenarioCard key={scenario.id} scenario={scenario} onNext={scenarios.startNew} loading={scenarios.loading} />}
          </PracticeLayout>
        )}
      </div>
    </div>
  );
}

function ChallengeTags({ item }: { item: PracticeItem }) {
  return (
    <div className="mt-2 flex flex-wrap gap-2 text-xs font-bold text-muted-foreground">
      {item.topic && <span className="rounded-full bg-muted px-2.5 py-1 capitalize">{item.topic}</span>}
      {item.difficulty && <span className="rounded-full bg-muted px-2.5 py-1 capitalize">{item.difficulty}</span>}
      <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1"><Zap className="size-3" /> +{PRACTICE_XP} XP</span>
    </div>
  );
}

function PracticeLayout<T extends PracticeItem>({ feed, listLabel, newLabel, intro, children }: { feed: Feed<T>; listLabel: string; newLabel: string; intro: string; children: (item: T) => ReactNode }) {
  const { progress } = useProgress();
  return (
    <div className="grid items-start gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
      <aside className="surface-card rounded-2xl p-3">
        <button onClick={feed.startNew} disabled={feed.loading || !feed.ready} className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground disabled:opacity-45">
          {feed.loading ? <LoaderCircle className="size-4 animate-spin" /> : <Sparkles className="size-4" />} {newLabel}
        </button>
        <p className="px-3 pb-2 pt-4 text-eyebrow text-muted-foreground">{listLabel}</p>
        {feed.items.length === 0 && <p className="px-3 pb-3 text-sm leading-6 text-muted-foreground">Challenges you try will appear here.</p>}
        {feed.items.slice(0, 6).map((item, index) => {
          const isActive = item.id === feed.active?.id;
          return (
            <button key={item.id} onClick={() => feed.select(item.id)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition ${isActive ? "bg-muted font-bold" : "text-muted-foreground hover:bg-muted/60"}`}>
              <span className={`grid size-7 shrink-0 place-items-center rounded-lg text-xs font-bold ${isActive ? "bg-primary text-primary-foreground" : "bg-muted"}`}>{index + 1}</span>
              <span className="min-w-0 flex-1">{item.title}</span>
              {progress.earnedPractice.includes(item.id) && <Check className="size-4 shrink-0 text-success" aria-label="Completed" />}
            </button>
          );
        })}
      </aside>

      <div className="min-w-0">
        {feed.notice && <p className="mb-4 rounded-2xl border border-border bg-muted p-4 text-sm leading-6" role="status">{feed.notice}</p>}
        {feed.loading ? (
          <section className="surface-card rounded-3xl p-6 sm:p-8" role="status" aria-live="polite">
            <div className="flex items-center gap-3"><LoaderCircle className="size-5 animate-spin text-primary" /><h2 className="text-xl">Creating a fresh challenge…</h2></div>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">This takes about ten seconds.</p>
            <div className="mt-6 space-y-3"><div className="h-4 w-2/3 animate-pulse rounded-full bg-muted" /><div className="h-4 w-full animate-pulse rounded-full bg-muted" /><div className="h-4 w-5/6 animate-pulse rounded-full bg-muted" /></div>
          </section>
        ) : feed.active ? (
          children(feed.active)
        ) : (
          <section className="surface-card rounded-3xl p-6 sm:p-8">
            <span className="grid size-11 place-items-center rounded-xl bg-muted text-primary"><Sparkles className="size-5" /></span>
            <h2 className="mt-4 text-2xl">Ready for a fresh challenge?</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">{intro}</p>
            <button onClick={feed.startNew} disabled={!feed.ready} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground disabled:opacity-45"><Sparkles className="size-4" /> Start a challenge</button>
          </section>
        )}
      </div>
    </div>
  );
}

function PromptChallengeCard({ challenge, onNext, loading }: { challenge: PromptChallenge; onNext: () => void; loading: boolean }) {
  const { progress, completePractice, earnPractice } = useProgress();
  const [prompt, setPrompt] = useState("");
  const [feedback, setFeedback] = useState<PromptFeedback | null>(null);
  const earned = progress.earnedPractice.includes(challenge.id);

  const submit = () => {
    if (!prompt.trim()) return;
    const result = evaluatePrompt(challenge, prompt);
    setFeedback(result);
    completePractice(challenge.id);
    if (result.passed) earnPractice(challenge.id);
  };

  return (
      <section className="surface-card rounded-3xl p-6 sm:p-8">
        <div className="flex items-start gap-4"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-module-tools-soft text-module-tools"><MessageSquareText className="size-5" /></span><div className="min-w-0"><p className="text-eyebrow text-module-tools">Prompt writing challenge</p><h2 className="mt-1 text-2xl">{challenge.title}</h2><ChallengeTags item={challenge} /></div></div>
        <p className="mt-5 rounded-2xl bg-muted p-4 text-sm leading-6">{challenge.description}</p>
        <label htmlFor="prompt-response" className="mt-6 block text-sm font-bold">Your prompt</label>
        <textarea id="prompt-response" value={prompt} onChange={(event) => { setPrompt(event.target.value); setFeedback(null); }} placeholder="Write your prompt here. Include the goal, context, limits, and format…" className="mt-2 min-h-40 w-full resize-y rounded-2xl border border-input bg-background p-4 text-sm leading-6 outline-none transition focus:border-primary focus:ring-3 focus:ring-ring" />
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">Feedback checks the requirements—your prompt stays on this device.</p>
          <button onClick={submit} disabled={!prompt.trim()} className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground disabled:opacity-45"><Send className="size-4" /> Check my prompt</button>
        </div>

        {feedback && (
          <div className={`mt-6 rounded-2xl border p-5 ${feedback.passed ? "border-success bg-success-soft" : "border-border bg-muted"}`} role="status" aria-live="polite">
            <div className="flex items-center gap-2">{feedback.passed ? <CheckCircle2 className="size-6 text-success" /> : <Lightbulb className="size-6 text-primary" />}<h3 className="text-lg">{feedback.passed ? `Strong prompt—every requirement is covered. +${PRACTICE_XP} XP` : "Good start. Make it more specific."}</h3></div>
            <div className="mt-4 space-y-2.5">{feedback.checks.map((check) => <div key={check.id} className="flex items-start gap-2.5 text-sm">{check.passed ? <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" /> : <XCircle className="mt-0.5 size-4 shrink-0 text-muted-foreground" />}<div><p className="font-semibold">{check.label}</p>{!check.passed && <p className="mt-0.5 text-xs leading-5 text-muted-foreground">{check.hint}</p>}</div></div>)}</div>
            <p className="mt-4 text-xs text-muted-foreground">Word count: {feedback.wordCount}. {feedback.passed ? "Ready for another one?" : `Edit your prompt and check it again to earn +${PRACTICE_XP} XP.`}</p>
          </div>
        )}
        {!feedback && earned && <p className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-success"><CheckCircle2 className="size-4" /> You completed this challenge.</p>}

        <div><button onClick={onNext} disabled={loading} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary disabled:opacity-45">Next challenge <ArrowRight className="size-4" /></button></div>
      </section>
  );
}

function ScenarioCard({ scenario, onNext, loading }: { scenario: EthicalScenario; onNext: () => void; loading: boolean }) {
  const { completePractice, earnPractice } = useProgress();
  const [selected, setSelected] = useState<number | null>(null);
  const correct = selected === scenario.correctIndex;
  const choiceFeedback = selected !== null ? scenario.optionFeedback?.[selected] : undefined;

  const answer = (index: number) => {
    if (selected !== null) return;
    setSelected(index);
    completePractice(scenario.id);
    if (index === scenario.correctIndex) earnPractice(scenario.id);
  };

  return (
      <section className="surface-card rounded-3xl p-6 sm:p-8">
        <div className="flex items-start gap-4"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-module-ethics-soft text-module-ethics"><Scale className="size-5" /></span><div className="min-w-0"><p className="text-eyebrow text-module-ethics">Ethical scenario</p><h2 className="mt-1 text-2xl">{scenario.title}</h2><ChallengeTags item={scenario} /></div></div>
        <p className="mt-5 rounded-2xl bg-muted p-5 text-base leading-7">{scenario.situation}</p>
        <h3 className="mt-6 text-sm font-bold">What is the most responsible next step?</h3>
        <div className="mt-3 grid gap-3" role="radiogroup" aria-label="Scenario answers">
          {scenario.options.map((option, index) => {
            const isSelected = selected === index;
            const isCorrect = index === scenario.correctIndex;
            const style = selected !== null && isCorrect
              ? "border-success bg-success-soft"
              : selected !== null && isSelected
                ? "border-destructive bg-destructive/5"
                : "border-border hover:border-primary/50 hover:bg-muted/50";
            return (
              <button key={option} role="radio" aria-checked={isSelected} disabled={selected !== null} onClick={() => answer(index)} className={`flex items-start gap-3 rounded-xl border p-4 text-left text-sm leading-6 transition ${style}`}>
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-border text-xs font-bold">{String.fromCharCode(65 + index)}</span><span className="flex-1">{option}</span>
                {selected !== null && isCorrect && <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" />}
                {selected !== null && isSelected && !isCorrect && <XCircle className="mt-0.5 size-5 shrink-0 text-destructive" />}
              </button>
            );
          })}
        </div>
        {selected !== null && (
          <div className={`mt-5 rounded-2xl p-5 ${correct ? "bg-success-soft" : "bg-muted"}`} role="status" aria-live="polite">
            <h3 className="text-lg">{correct ? `Responsible choice. +${PRACTICE_XP} XP` : "There’s a safer choice."}</h3>
            {choiceFeedback && <p className="mt-2 text-sm font-semibold leading-6">{choiceFeedback}</p>}
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{scenario.explanation}</p>
          </div>
        )}
        <div><button onClick={onNext} disabled={loading} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary disabled:opacity-45">Next scenario <ArrowRight className="size-4" /></button></div>
      </section>
  );
}
