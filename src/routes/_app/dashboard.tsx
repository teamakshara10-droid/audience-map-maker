import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, BookOpen, Check, Lightbulb, Sparkles, Zap } from "lucide-react";
import { ModuleIcon } from "@/components/learning/ModuleIcon";
import { ProgressBar } from "@/components/learning/ProgressBar";
import { useProgress } from "@/contexts/ProgressContext";
import { MODULES } from "@/data/learning";
import { getContinueModule, getEarnedBadges, getModuleProgress, getOverallProgress } from "@/lib/progress";

export const Route = createFileRoute("/_app/dashboard")({
  component: Dashboard,
  head: () => ({
    meta: [
      { title: "Dashboard — AIgnite" },
      { name: "description", content: "Track your AI learning progress, XP, level, modules, and earned badges." },
      { property: "og:title", content: "Your learning dashboard — AIgnite" },
      { property: "og:description", content: "Continue your next AI lesson and see your progress at a glance." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

function Dashboard() {
  const { progress, xp, level } = useProgress();
  const overall = getOverallProgress(progress);
  const badges = getEarnedBadges(progress);
  const continueModule = getContinueModule(progress);
  const allComplete = overall === 100;

  return (
    <div className="page-enter space-y-8">
      <section className="relative overflow-hidden rounded-3xl bg-hero p-6 text-hero-foreground shadow-sm sm:p-8">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative grid items-center gap-8 sm:grid-cols-[1fr_auto]">
          <div>
            <p className="text-eyebrow text-hero-accent">Welcome to AIgnite</p>
            <h1 className="mt-3 max-w-xl text-3xl sm:text-4xl">Ready to spark your AI skills?</h1>
            <p className="mt-3 max-w-lg text-sm leading-6 text-hero-muted sm:text-base">
              Short lessons, useful practice, and smart habits for using AI confidently.
            </p>
            <Link
              to={allComplete ? "/learn" : "/learn/$moduleId"}
              params={allComplete ? undefined : { moduleId: continueModule.id }}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              {allComplete ? "Review your learning" : "Continue Learning"}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="flex items-center gap-4 sm:block sm:text-center">
            <div className="relative grid size-32 place-items-center">
              <svg className="absolute inset-0 size-full -rotate-90" viewBox="0 0 120 120" aria-hidden="true">
                <circle cx="60" cy="60" r="51" fill="none" stroke="currentColor" strokeWidth="9" className="text-sidebar-accent" />
                <circle cx="60" cy="60" r="51" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" pathLength="100" strokeDasharray={`${overall} 100`} className="text-hero-accent transition-all duration-700" />
              </svg>
              <div><span className="font-display text-3xl font-bold">{overall}%</span><span className="block text-xs text-hero-muted">complete</span></div>
            </div>
            <p className="max-w-32 text-sm text-hero-muted sm:mt-3 sm:max-w-none">Overall progress</p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-3 gap-3 sm:gap-4" aria-label="Learning stats">
        <div className="surface-card rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between"><p className="text-xs font-semibold text-muted-foreground sm:text-sm">Total XP</p><Zap className="size-4 text-primary sm:size-5" aria-hidden="true" /></div>
          <p className="mt-2 font-display text-2xl font-bold sm:text-3xl">{xp}</p>
          <p className="mt-1 hidden text-xs text-muted-foreground sm:block">Earned from lessons and quizzes</p>
        </div>
        <div className="surface-card rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between"><p className="text-xs font-semibold text-muted-foreground sm:text-sm">Current level</p><Sparkles className="size-4 text-module-tools sm:size-5" aria-hidden="true" /></div>
          <p className="mt-2 font-display text-2xl font-bold sm:text-3xl">{level.level}</p>
          <p className="mt-1 hidden text-xs text-muted-foreground sm:block">{level.remainingXp} XP to the next level</p>
        </div>
        <div className="surface-card rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between"><p className="text-xs font-semibold text-muted-foreground sm:text-sm">Badges</p><Award className="size-4 text-module-ethics sm:size-5" aria-hidden="true" /></div>
          <p className="mt-2 font-display text-2xl font-bold sm:text-3xl">{badges.length}<span className="text-lg text-muted-foreground">/3</span></p>
          <p className="mt-1 hidden text-xs text-muted-foreground sm:block">One for each completed module</p>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between gap-4">
          <div><p className="text-eyebrow text-primary">Your path</p><h2 className="mt-1 text-2xl">Three skills. One smart foundation.</h2></div>
          <Link to="/learn" className="hidden items-center gap-1 text-sm font-bold text-primary sm:inline-flex">View all <ArrowRight className="size-4" /></Link>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {MODULES.map((module, index) => {
            const moduleProgress = getModuleProgress(progress, module.id);
            return (
              <Link key={module.id} to="/learn/$moduleId" params={{ moduleId: module.id }} className="surface-card card-lift group rounded-2xl p-5">
                <div className="flex items-start justify-between">
                  <span className={`grid size-11 place-items-center rounded-xl ${module.softColorClass} ${module.colorClass}`}><ModuleIcon moduleId={module.id} /></span>
                  {moduleProgress.percent === 100 ? <span className="inline-flex items-center gap-1 rounded-full bg-success-soft px-2.5 py-1 text-xs font-bold text-success"><Check className="size-3.5" /> Complete</span> : <span className="text-xs font-bold text-muted-foreground">0{index + 1}</span>}
                </div>
                <h3 className="mt-5 text-lg">{module.title}</h3>
                <p className="mt-2 min-h-10 text-sm leading-5 text-muted-foreground">{module.description}</p>
                <div className="mt-5 flex items-center justify-between text-xs font-semibold text-muted-foreground"><span>{moduleProgress.lessonsComplete}/{module.lessons.length} lessons</span><span>{moduleProgress.percent}%</span></div>
                <ProgressBar value={moduleProgress.percent} label={`${module.title} progress`} className="mt-2" />
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary">{moduleProgress.percent === 100 ? "Review module" : moduleProgress.completed ? "Continue module" : "Start module"}<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="surface-card rounded-2xl p-5 sm:p-6">
          <div className="flex items-center justify-between"><div><p className="text-eyebrow text-primary">Milestones</p><h2 className="mt-1 text-xl">Recently earned badges</h2></div><Link to="/achievements" className="text-sm font-bold text-primary">View all</Link></div>
          {badges.length ? (
            <div className="mt-5 space-y-3">{badges.slice(-2).reverse().map((badge) => <div key={badge.moduleId} className="flex items-center gap-3 rounded-xl bg-success-soft p-3"><span className="grid size-10 place-items-center rounded-full bg-success text-success-foreground"><Award className="size-5" /></span><div><p className="text-sm font-bold">{badge.name}</p><p className="text-xs text-muted-foreground">{badge.description}</p></div></div>)}</div>
          ) : (
            <div className="mt-5 flex items-center gap-4 rounded-xl bg-muted p-4"><span className="grid size-11 shrink-0 place-items-center rounded-full bg-card text-muted-foreground"><Award className="size-5" /></span><div><p className="text-sm font-bold">Your first badge is waiting</p><p className="mt-0.5 text-xs leading-5 text-muted-foreground">Finish AI Fundamentals and pass its quiz to become an AI Explorer.</p></div></div>
          )}
        </div>
        <Link to="/practice" className="surface-card card-lift group flex flex-col justify-between rounded-2xl p-5 sm:p-6">
          <span className="grid size-11 place-items-center rounded-xl bg-module-tools-soft text-module-tools"><Lightbulb className="size-6" /></span>
          <div className="mt-6"><p className="text-eyebrow text-module-tools">Put it into practice</p><h2 className="mt-2 text-xl">Try a quick challenge</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Write a stronger prompt or make the call in an ethical AI scenario.</p></div>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary">Start practicing <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
        </Link>
      </section>
    </div>
  );
}
