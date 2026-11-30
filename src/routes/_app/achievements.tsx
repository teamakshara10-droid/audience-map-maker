import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, Check, Lock, Sparkles, Zap } from "lucide-react";
import { ModuleIcon } from "@/components/learning/ModuleIcon";
import { ProgressBar } from "@/components/learning/ProgressBar";
import { useProgress } from "@/contexts/ProgressContext";
import { MODULES } from "@/data/learning";
import { getEarnedBadges, getModuleProgress } from "@/lib/progress";

export const Route = createFileRoute("/_app/achievements")({
  component: AchievementsPage,
  head: () => ({
    meta: [
      { title: "Achievements — AIgnite" },
      { name: "description", content: "Celebrate your AI learning level, XP, and the three badges earned by completing each module." },
      { property: "og:title", content: "Your AI learning achievements — AIgnite" },
      { property: "og:description", content: "Track your progress toward AI Explorer, Prompt Pro, and AI Ethics Champion." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

function AchievementsPage() {
  const { progress, xp, level } = useProgress();
  const badges = getEarnedBadges(progress);

  return (
    <div className="page-enter">
      <header><p className="text-eyebrow text-primary">Achievements</p><h1 className="mt-2 text-3xl sm:text-4xl">Progress worth celebrating.</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">Three meaningful badges—one for each module you complete.</p></header>

      <section className="mt-8 grid gap-4 rounded-3xl bg-hero p-6 text-hero-foreground sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">
        <div><p className="text-eyebrow text-hero-accent">Your current level</p><div className="mt-3 flex items-center gap-3"><span className="grid size-14 place-items-center rounded-2xl bg-sidebar-accent text-hero-accent"><Sparkles className="size-7" /></span><div><h2 className="text-3xl">Level {level.level}</h2><p className="mt-1 text-sm text-hero-muted">{xp} XP earned · {badges.length}/3 badges</p></div></div></div>
        <div className="sm:w-64"><div className="mb-2 flex justify-between text-xs font-bold"><span>{level.currentLevelXp} XP</span><span className="text-hero-muted">Next: {level.requiredXp} XP</span></div><div className="h-2 overflow-hidden rounded-full bg-sidebar-accent" role="progressbar" aria-label="Progress to next level" aria-valuemin={0} aria-valuemax={100} aria-valuenow={level.percent}><div className="h-full rounded-full bg-hero-accent transition-[width] duration-500" style={{ width: `${level.percent}%` }} /></div><p className="mt-2 text-xs text-hero-muted">{level.remainingXp} XP until level {level.level + 1}</p></div>
      </section>

      <section className="mt-8">
        <div className="flex items-end justify-between"><div><p className="text-eyebrow text-primary">Badge collection</p><h2 className="mt-1 text-2xl">Your learning milestones</h2></div><span className="text-sm font-bold text-muted-foreground">{badges.length}/3 earned</span></div>
        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          {MODULES.map((module) => {
            const earned = badges.some((badge) => badge.moduleId === module.id);
            const moduleProgress = getModuleProgress(progress, module.id);
            return (
              <article key={module.id} className={`surface-card relative flex flex-col overflow-hidden rounded-3xl p-6 ${earned ? "border-success" : ""}`}>
                <div className="flex items-start justify-between"><span className={`grid size-16 place-items-center rounded-2xl ${earned ? "bg-success-soft text-success" : "bg-muted text-muted-foreground"}`}>{earned ? <Award className="size-8" /> : <Lock className="size-6" />}</span><span className={`grid size-10 place-items-center rounded-xl ${module.softColorClass} ${module.colorClass}`}><ModuleIcon moduleId={module.id} className="size-5" /></span></div>
                <p className={`mt-6 text-eyebrow ${earned ? "text-success" : "text-muted-foreground"}`}>{earned ? "Badge earned" : "In progress"}</p>
                <h3 className="mt-2 text-xl">{module.badge.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{module.badge.description}, including every lesson and the final quiz.</p>
                <div className="mt-5"><div className="mb-2 flex justify-between text-xs font-bold"><span className="text-muted-foreground">{moduleProgress.completed}/{moduleProgress.total} steps</span><span>{moduleProgress.percent}%</span></div><ProgressBar value={moduleProgress.percent} label={`${module.badge.name} progress`} /></div>
                {earned ? <p className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-success"><Check className="size-4" /> Complete</p> : <Link to="/learn/$moduleId" params={{ moduleId: module.id }} className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary">Keep learning <ArrowRight className="size-4" /></Link>}
              </article>
            );
          })}
        </div>
      </section>

      <section className="surface-card mt-8 flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-module-fundamentals-soft text-module-fundamentals"><Zap className="size-5" /></span><div><h2 className="text-base">How XP works</h2><p className="mt-1 text-sm text-muted-foreground">Earn 25 XP for each lesson and 100 XP for each passed quiz. First completions count.</p></div></div>
        <Link to="/learn" className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-primary">Earn more XP <ArrowRight className="size-4" /></Link>
      </section>
    </div>
  );
}
