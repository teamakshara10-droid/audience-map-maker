import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Award, BookOpen, Check, CheckCircle2, ChevronLeft, Circle, Lightbulb, Lock, RotateCcw, XCircle } from "lucide-react";
import { ModuleIcon } from "@/components/learning/ModuleIcon";
import { ProgressBar } from "@/components/learning/ProgressBar";
import { useProgress } from "@/contexts/ProgressContext";
import { getModule, type LearningModule, type QuizQuestion } from "@/data/learning";
import { LESSON_XP, QUIZ_PASS_PERCENT, getModuleProgress } from "@/lib/progress";
import { moduleQuestionsQuery } from "@/lib/quiz-questions";

export const Route = createFileRoute("/_app/learn/$moduleId")({
  beforeLoad: ({ params }) => { if (!getModule(params.moduleId)) throw notFound(); },
  component: ModulePage,
  head: ({ params }) => {
    const module = getModule(params.moduleId);
    const title = module ? `${module.title} — AIgnite` : "Learning module — AIgnite";
    const description = module?.description ?? "Complete short AI lessons and a module quiz on AIgnite.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
});

function ModulePage() {
  const { moduleId } = Route.useParams();
  const module = getModule(moduleId);
  if (!module) return null;
  return <ModuleDetail key={module.id} module={module} />;
}

function ModuleDetail({ module }: { module: LearningModule }) {
  const { progress, completeLesson } = useProgress();
  const moduleProgress = getModuleProgress(progress, module.id);
  const firstIncomplete = module.lessons.find((lesson) => !progress.completedLessons.includes(lesson.id));
  const [activeLessonId, setActiveLessonId] = useState(firstIncomplete?.id ?? module.lessons[0]?.id ?? "");
  const [view, setView] = useState<"lesson" | "quiz">(moduleProgress.lessonsComplete === module.lessons.length && !moduleProgress.quizPassed ? "quiz" : "lesson");
  const activeLesson = module.lessons.find((lesson) => lesson.id === activeLessonId) ?? module.lessons[0];
  const activeIndex = module.lessons.findIndex((lesson) => lesson.id === activeLesson?.id);
  const allLessonsComplete = moduleProgress.lessonsComplete === module.lessons.length;

  if (!activeLesson) return null;

  const continueLesson = () => {
    completeLesson(activeLesson.id);
    const next = module.lessons[activeIndex + 1];
    if (next) {
      setActiveLessonId(next.id);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setView("quiz");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="page-enter">
      <Link to="/learn" className="inline-flex items-center gap-1.5 text-sm font-bold text-muted-foreground transition hover:text-foreground"><ArrowLeft className="size-4" /> Back to Learn</Link>
      <header className="mt-5 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <span className={`grid size-14 shrink-0 place-items-center rounded-2xl ${module.softColorClass} ${module.colorClass}`}><ModuleIcon moduleId={module.id} className="size-7" /></span>
          <div><p className="text-eyebrow text-muted-foreground">Learning module</p><h1 className="mt-1 text-2xl sm:text-3xl">{module.title}</h1></div>
        </div>
        <div className="w-full sm:w-48"><div className="mb-2 flex justify-between text-xs font-bold"><span>{moduleProgress.completed}/{moduleProgress.total} steps</span><span>{moduleProgress.percent}%</span></div><ProgressBar value={moduleProgress.percent} label={`${module.title} progress`} /></div>
      </header>

      <div className="mt-7 grid items-start gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="surface-card rounded-2xl p-3 lg:sticky lg:top-24" aria-label="Module lessons">
          <p className="px-3 pb-2 pt-1 text-eyebrow text-muted-foreground">Your lessons</p>
          <div className="space-y-1">
            {module.lessons.map((lesson, index) => {
              const complete = progress.completedLessons.includes(lesson.id);
              const active = view === "lesson" && lesson.id === activeLesson.id;
              return (
                <button key={lesson.id} onClick={() => { setActiveLessonId(lesson.id); setView("lesson"); }} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition ${active ? "bg-muted font-bold text-foreground" : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"}`} aria-current={active ? "step" : undefined}>
                  {complete ? <CheckCircle2 className="size-5 shrink-0 text-success" aria-label="Completed" /> : <Circle className="size-5 shrink-0" aria-hidden="true" />}
                  <span className="min-w-0 flex-1"><span className="mr-1 text-xs text-muted-foreground">{index + 1}.</span>{lesson.title}</span>
                </button>
              );
            })}
            <button onClick={() => setView("quiz")} disabled={!allLessonsComplete} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition ${view === "quiz" ? "bg-muted font-bold" : "text-muted-foreground hover:bg-muted/60"} disabled:opacity-45`} title={!allLessonsComplete ? "Complete every lesson to unlock the quiz" : undefined}>
              {moduleProgress.quizPassed ? <CheckCircle2 className="size-5 shrink-0 text-success" /> : allLessonsComplete ? <Award className="size-5 shrink-0 text-primary" /> : <Lock className="size-4 shrink-0" />}
              <span className="flex-1">Module quiz</span>
              <span className="text-xs">+100 XP</span>
            </button>
          </div>
          {!allLessonsComplete && <p className="px-3 pb-1 pt-3 text-xs leading-5 text-muted-foreground">Finish all {module.lessons.length} lessons to unlock the quiz.</p>}
        </aside>

        {view === "lesson" ? (
          <article className="surface-card overflow-hidden rounded-3xl">
            <div className="border-b border-border p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-muted-foreground"><span className="rounded-full bg-muted px-2.5 py-1">Lesson {activeIndex + 1} of {module.lessons.length}</span><span>{activeLesson.minutes} min read</span><span>·</span><span>+{LESSON_XP} XP</span></div>
              <h2 className="mt-4 text-2xl sm:text-3xl">{activeLesson.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground sm:text-base">{activeLesson.summary}</p>
            </div>
            <div className="space-y-7 p-6 sm:p-8">
              {activeLesson.sections.map((section) => (
                <section key={section.heading}><h3 className="text-lg">{section.heading}</h3><p className="mt-2 text-[15px] leading-7 text-muted-foreground">{section.body}</p></section>
              ))}
              <div className={`rounded-2xl p-5 ${module.softColorClass}`}>
                <p className={`flex items-center gap-2 text-sm font-bold ${module.colorClass}`}><Lightbulb className="size-5" /> Remember this</p>
                <p className="mt-2 text-sm font-semibold leading-6">{activeLesson.keyPoint}</p>
              </div>
              {module.source && <p className="text-xs leading-5 text-muted-foreground"><strong>Source:</strong> {module.source}</p>}
              <div className="flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                <button onClick={() => { const previous = module.lessons[activeIndex - 1]; if (previous) setActiveLessonId(previous.id); }} disabled={activeIndex === 0} className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-bold disabled:opacity-40"><ChevronLeft className="size-4" /> Previous</button>
                <button onClick={continueLesson} className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition hover:opacity-90">
                  {progress.completedLessons.includes(activeLesson.id) ? "Continue" : `Complete lesson · +${LESSON_XP} XP`}<ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          </article>
        ) : (
          <ModuleQuiz module={module} />
        )}
      </div>
    </div>
  );
}

function ModuleQuiz({ module }: { module: LearningModule }) {
  const { data, isPending, isError, refetch, isFetching } = useQuery(moduleQuestionsQuery(module.id));

  if (isPending) {
    return (
      <section className="surface-card rounded-3xl p-6 sm:p-8" role="status" aria-live="polite">
        <p className="text-eyebrow text-primary">Final check</p>
        <h2 className="mt-2 text-2xl sm:text-3xl">{module.shortTitle} quiz</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">Loading quiz questions…</p>
      </section>
    );
  }

  // The built-in questions are used only when the question bank cannot be reached or has none for this module.
  const fromBank = !isError && data.length > 0;
  const questions = fromBank ? data : module.quiz;
  return (
    <QuizForm
      key={fromBank ? "bank" : "built-in"}
      module={module}
      questions={questions}
      notice={fromBank ? null : (
        <div className="mx-6 mt-6 flex flex-col gap-3 rounded-2xl bg-muted p-4 text-sm leading-6 text-muted-foreground sm:mx-8 sm:flex-row sm:items-center sm:justify-between" data-testid="quiz-fallback-notice">
          <p>The question bank could not be loaded, so this quiz is using the built-in questions.</p>
          <button type="button" onClick={() => { void refetch(); }} disabled={isFetching} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-xs font-bold text-foreground disabled:opacity-45"><RotateCcw className="size-3.5" /> Reload questions</button>
        </div>
      )}
    />
  );
}

function QuizForm({ module, questions, notice }: { module: LearningModule; questions: QuizQuestion[]; notice: ReactNode }) {
  const { progress, recordQuiz } = useProgress();
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter((question, index) => answers[index] === question.correctIndex).length;
  const score = Math.round((correctCount / questions.length) * 100);
  const totalPoints = questions.reduce((sum, question) => sum + (question.points ?? 0), 0);
  const earnedPoints = questions.reduce((sum, question, index) => sum + (answers[index] === question.correctIndex ? (question.points ?? 0) : 0), 0);
  const passed = score >= QUIZ_PASS_PERCENT;

  const submitQuiz = () => {
    if (answeredCount !== questions.length) return;
    recordQuiz(module.id, score);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const retry = () => { setAnswers({}); setSubmitted(false); };

  return (
    <section className="surface-card overflow-hidden rounded-3xl">
      <div className="border-b border-border p-6 sm:p-8">
        <p className="text-eyebrow text-primary">Final check</p>
        <h2 className="mt-2 text-2xl sm:text-3xl">{module.shortTitle} quiz</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">Answer all {questions.length} questions. Score {QUIZ_PASS_PERCENT}% or higher to earn +100 XP and your {module.badge.name} badge.</p>
      </div>

      {notice}

      {submitted && (
        <div className={`mx-6 mt-6 rounded-2xl p-5 sm:mx-8 ${passed ? "bg-success-soft" : "bg-muted"}`} role="status">
          <div className="flex items-start gap-3">
            {passed ? <Award className="mt-0.5 size-7 shrink-0 text-success" /> : <RotateCcw className="mt-0.5 size-6 shrink-0 text-primary" />}
            <div><h3 className="text-xl">{passed ? `${score}% — quiz passed!` : `${score}% — almost there`}</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">{passed ? `You earned the ${module.badge.name} badge. Your progress and XP are saved.` : `You need ${QUIZ_PASS_PERCENT}% to pass. Review the explanations, then try again.`}{totalPoints > 0 && <span className="mt-1 block font-bold text-foreground">Points: {earnedPoints}/{totalPoints}</span>}</p></div>
          </div>
        </div>
      )}

      <div className="space-y-8 p-6 sm:p-8">
        {questions.map((question, questionIndex) => (
          <fieldset key={question.question} className="border-b border-border pb-8 last:border-0 last:pb-0">
            <legend className="w-full text-base font-bold leading-6"><span className="mr-2 text-primary">{questionIndex + 1}.</span>{question.question}</legend>
            {(question.points !== undefined || question.topic || question.difficulty) && (
              <p className="mt-2 flex flex-wrap gap-2 text-xs font-bold text-muted-foreground">
                {question.points !== undefined && <span className="rounded-full bg-muted px-2.5 py-1">{question.points} {question.points === 1 ? "point" : "points"}</span>}
                {question.topic && <span className="rounded-full bg-muted px-2.5 py-1">{question.topic}</span>}
                {question.difficulty && <span className="rounded-full bg-muted px-2.5 py-1 capitalize">{question.difficulty}</span>}
              </p>
            )}
            <div className="mt-4 grid gap-2.5">
              {question.options.map((option, optionIndex) => {
                const selected = answers[questionIndex] === optionIndex;
                const correct = question.correctIndex === optionIndex;
                const style = submitted && correct
                  ? "border-success bg-success-soft"
                  : submitted && selected
                    ? "border-destructive bg-destructive/5"
                    : selected
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50 hover:bg-muted/50";
                return (
                  <button key={`${optionIndex}-${option}`} type="button" role="radio" aria-checked={selected} disabled={submitted} onClick={() => setAnswers((current) => ({ ...current, [questionIndex]: optionIndex }))} className={`flex items-start gap-3 rounded-xl border p-3.5 text-left text-sm leading-6 transition ${style}`}>
                    <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border text-[11px] font-bold ${selected || (submitted && correct) ? "border-primary text-primary" : "border-border text-muted-foreground"}`}>{String.fromCharCode(65 + optionIndex)}</span>
                    <span className="flex-1">{option}</span>
                    {submitted && correct && <Check className="mt-1 size-4 shrink-0 text-success" aria-label="Correct answer" />}
                    {submitted && selected && !correct && <XCircle className="mt-1 size-4 shrink-0 text-destructive" aria-label="Your answer" />}
                  </button>
                );
              })}
            </div>
            {submitted && (
              <p className="mt-3 rounded-xl bg-muted p-3 text-xs leading-5 text-muted-foreground">
                <strong className={answers[questionIndex] === question.correctIndex ? "text-success" : "text-destructive"}>{answers[questionIndex] === question.correctIndex ? "Correct" : "Incorrect"}{question.points !== undefined ? ` · ${answers[questionIndex] === question.correctIndex ? question.points : 0}/${question.points} points` : ""}.</strong>
                {question.explanation && <> <strong className="text-foreground">Why:</strong> {question.explanation}</>}
              </p>
            )}
          </fieldset>
        ))}
      </div>

      <div className="flex flex-col gap-3 border-t border-border bg-muted/40 p-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="text-xs font-semibold text-muted-foreground">{submitted ? `Best score: ${progress.quizScores[module.id] ?? score}%` : `${answeredCount}/${questions.length} answered`}</p>
        {submitted ? (
          <div className="flex gap-3">
            <button onClick={retry} className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-bold"><RotateCcw className="size-4" /> Try again</button>
            {passed && <Link to="/achievements" className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground">View badge <ArrowRight className="size-4" /></Link>}
          </div>
        ) : (
          <button onClick={submitQuiz} disabled={answeredCount !== questions.length} className="rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground disabled:opacity-45">Submit quiz</button>
        )}
      </div>
    </section>
  );
}
