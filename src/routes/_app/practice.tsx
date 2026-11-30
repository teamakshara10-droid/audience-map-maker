import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Check, CheckCircle2, Lightbulb, MessageSquareText, Scale, Send, XCircle } from "lucide-react";
import { useProgress } from "@/contexts/ProgressContext";
import { ETHICAL_SCENARIOS, PROMPT_CHALLENGES } from "@/data/learning";
import { evaluatePrompt, type PromptFeedback } from "@/lib/practice";

export const Route = createFileRoute("/_app/practice")({
  component: PracticePage,
  head: () => ({
    meta: [
      { title: "AI Practice — AIgnite" },
      { name: "description", content: "Practice writing effective AI prompts and making responsible choices with immediate feedback." },
      { property: "og:title", content: "Interactive AI practice — AIgnite" },
      { property: "og:description", content: "Try prompt-writing challenges and ethical AI scenarios with clear, immediate feedback." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

function PracticePage() {
  const [mode, setMode] = useState<"prompts" | "scenarios">("prompts");
  const { progress } = useProgress();
  const totalPractice = PROMPT_CHALLENGES.length + ETHICAL_SCENARIOS.length;
  const completed = [...PROMPT_CHALLENGES, ...ETHICAL_SCENARIOS].filter((item) => progress.completedPractice.includes(item.id)).length;

  return (
    <div className="page-enter">
      <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div><p className="text-eyebrow text-primary">Practice</p><h1 className="mt-2 text-3xl sm:text-4xl">Learn by making a choice.</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">No complicated games—just useful challenges and instant, specific feedback.</p></div>
        <div className="shrink-0 rounded-xl border border-border bg-card px-4 py-3 text-sm shadow-sm"><span className="font-bold text-primary">{completed}/{totalPractice}</span><span className="ml-2 text-muted-foreground">challenges tried</span></div>
      </header>

      <div className="mt-7 inline-flex rounded-xl border border-border bg-card p-1 shadow-sm" role="tablist" aria-label="Practice type">
        <button role="tab" aria-selected={mode === "prompts"} onClick={() => setMode("prompts")} className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition ${mode === "prompts" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}><MessageSquareText className="size-4" /> Prompt writing</button>
        <button role="tab" aria-selected={mode === "scenarios"} onClick={() => setMode("scenarios")} className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition ${mode === "scenarios" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}><Scale className="size-4" /> Ethical scenarios</button>
      </div>

      <div className="mt-6" role="tabpanel">
        {mode === "prompts" ? <PromptPractice /> : <ScenarioPractice />}
      </div>
    </div>
  );
}

function PromptPractice() {
  const { progress, completePractice } = useProgress();
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [prompt, setPrompt] = useState("");
  const [feedback, setFeedback] = useState<PromptFeedback | null>(null);
  const challenge = PROMPT_CHALLENGES[challengeIndex];
  if (!challenge) return null;

  const selectChallenge = (index: number) => { setChallengeIndex(index); setPrompt(""); setFeedback(null); };
  const submit = () => {
    if (!prompt.trim()) return;
    setFeedback(evaluatePrompt(challenge, prompt));
    completePractice(challenge.id);
  };

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
      <aside className="surface-card rounded-2xl p-3">
        <p className="px-3 pb-2 pt-1 text-eyebrow text-muted-foreground">Prompt challenges</p>
        {PROMPT_CHALLENGES.map((item, index) => (
          <button key={item.id} onClick={() => selectChallenge(index)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition ${index === challengeIndex ? "bg-muted font-bold" : "text-muted-foreground hover:bg-muted/60"}`}>
            <span className={`grid size-7 shrink-0 place-items-center rounded-lg text-xs font-bold ${index === challengeIndex ? "bg-primary text-primary-foreground" : "bg-muted"}`}>{index + 1}</span>
            <span className="flex-1">{item.title}</span>
            {progress.completedPractice.includes(item.id) && <Check className="size-4 text-success" aria-label="Tried" />}
          </button>
        ))}
      </aside>

      <section className="surface-card rounded-3xl p-6 sm:p-8">
        <div className="flex items-start gap-4"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-module-tools-soft text-module-tools"><MessageSquareText className="size-5" /></span><div><p className="text-eyebrow text-module-tools">Challenge {challengeIndex + 1}</p><h2 className="mt-1 text-2xl">{challenge.title}</h2></div></div>
        <p className="mt-5 rounded-2xl bg-muted p-4 text-sm leading-6">{challenge.description}</p>
        <label htmlFor="prompt-response" className="mt-6 block text-sm font-bold">Your prompt</label>
        <textarea id="prompt-response" value={prompt} onChange={(event) => { setPrompt(event.target.value); setFeedback(null); }} placeholder="Write your prompt here. Include the goal, context, limits, and format…" className="mt-2 min-h-40 w-full resize-y rounded-2xl border border-input bg-background p-4 text-sm leading-6 outline-none transition focus:border-primary focus:ring-3 focus:ring-ring" />
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">Feedback checks the requirements—your prompt stays on this device.</p>
          <button onClick={submit} disabled={!prompt.trim()} className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground disabled:opacity-45"><Send className="size-4" /> Check my prompt</button>
        </div>

        {feedback && (
          <div className={`mt-6 rounded-2xl border p-5 ${feedback.passed ? "border-success bg-success-soft" : "border-border bg-muted"}`} role="status" aria-live="polite">
            <div className="flex items-center gap-2">{feedback.passed ? <CheckCircle2 className="size-6 text-success" /> : <Lightbulb className="size-6 text-primary" />}<h3 className="text-lg">{feedback.passed ? "Strong prompt—every requirement is covered." : "Good start. Make it more specific."}</h3></div>
            <div className="mt-4 space-y-2.5">{feedback.checks.map((check) => <div key={check.id} className="flex items-start gap-2.5 text-sm">{check.passed ? <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" /> : <XCircle className="mt-0.5 size-4 shrink-0 text-muted-foreground" />}<div><p className="font-semibold">{check.label}</p>{!check.passed && <p className="mt-0.5 text-xs leading-5 text-muted-foreground">{check.hint}</p>}</div></div>)}</div>
            <p className="mt-4 text-xs text-muted-foreground">Word count: {feedback.wordCount}. Edit your prompt and check it again as often as you like.</p>
          </div>
        )}

        <button onClick={() => selectChallenge((challengeIndex + 1) % PROMPT_CHALLENGES.length)} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary">Next challenge <ArrowRight className="size-4" /></button>
      </section>
    </div>
  );
}

function ScenarioPractice() {
  const { progress, completePractice } = useProgress();
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const scenario = ETHICAL_SCENARIOS[scenarioIndex];
  if (!scenario) return null;
  const correct = selected === scenario.correctIndex;

  const selectScenario = (index: number) => { setScenarioIndex(index); setSelected(null); };
  const answer = (index: number) => {
    if (selected !== null) return;
    setSelected(index);
    completePractice(scenario.id);
  };

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
      <aside className="surface-card rounded-2xl p-3">
        <p className="px-3 pb-2 pt-1 text-eyebrow text-muted-foreground">Real-life choices</p>
        {ETHICAL_SCENARIOS.map((item, index) => (
          <button key={item.id} onClick={() => selectScenario(index)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition ${index === scenarioIndex ? "bg-muted font-bold" : "text-muted-foreground hover:bg-muted/60"}`}>
            <span className={`grid size-7 shrink-0 place-items-center rounded-lg text-xs font-bold ${index === scenarioIndex ? "bg-primary text-primary-foreground" : "bg-muted"}`}>{index + 1}</span>
            <span className="flex-1">{item.title}</span>
            {progress.completedPractice.includes(item.id) && <Check className="size-4 text-success" aria-label="Tried" />}
          </button>
        ))}
      </aside>

      <section className="surface-card rounded-3xl p-6 sm:p-8">
        <div className="flex items-start gap-4"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-module-ethics-soft text-module-ethics"><Scale className="size-5" /></span><div><p className="text-eyebrow text-module-ethics">Scenario {scenarioIndex + 1}</p><h2 className="mt-1 text-2xl">{scenario.title}</h2></div></div>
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
            <h3 className="text-lg">{correct ? "Responsible choice." : "There’s a safer choice."}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{scenario.explanation}</p>
          </div>
        )}
        <button onClick={() => selectScenario((scenarioIndex + 1) % ETHICAL_SCENARIOS.length)} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary">Next scenario <ArrowRight className="size-4" /></button>
      </section>
    </div>
  );
}
