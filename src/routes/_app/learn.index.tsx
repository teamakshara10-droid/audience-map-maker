import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Clock3 } from "lucide-react";
import { ModuleIcon } from "@/components/learning/ModuleIcon";
import { ProgressBar } from "@/components/learning/ProgressBar";
import { useProgress } from "@/contexts/ProgressContext";
import { MODULES } from "@/data/learning";
import { getModuleProgress, getOverallProgress } from "@/lib/progress";

export const Route = createFileRoute("/_app/learn/")({
  component: LearnPage,
  head: () => ({
    meta: [
      { title: "Learn AI — AIgnite" },
      { name: "description", content: "Explore AI Fundamentals, AI Tools & Techniques, and Ethical AI through short lessons and quizzes." },
      { property: "og:title", content: "Three focused AI learning modules — AIgnite" },
      { property: "og:description", content: "Build practical AI skills and responsible habits, one short lesson at a time." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

function LearnPage() {
  const { progress } = useProgress();
  const overall = getOverallProgress(progress);
  return (
    <div className="page-enter">
      <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div><p className="text-eyebrow text-primary">Learn</p><h1 className="mt-2 text-3xl sm:text-4xl">Learn AI, one clear step at a time.</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">Three focused modules. Short lessons. A quick quiz at the end of each.</p></div>
        <div className="shrink-0 rounded-xl border border-border bg-card px-4 py-3 text-sm shadow-sm"><span className="font-bold text-primary">{overall}%</span><span className="ml-2 text-muted-foreground">overall complete</span></div>
      </header>

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {MODULES.map((module, index) => {
          const moduleProgress = getModuleProgress(progress, module.id);
          const minutes = module.lessons.reduce((sum, lesson) => sum + lesson.minutes, 0);
          return (
            <article key={module.id} className="surface-card card-lift flex flex-col rounded-3xl p-6">
              <div className="flex items-start justify-between">
                <span className={`grid size-12 place-items-center rounded-2xl ${module.softColorClass} ${module.colorClass}`}><ModuleIcon moduleId={module.id} className="size-6" /></span>
                <span className="text-eyebrow text-muted-foreground">Module 0{index + 1}</span>
              </div>
              <h2 className="mt-6 text-xl">{module.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{module.description}</p>
              <div className="mt-5 flex items-center gap-4 text-xs font-semibold text-muted-foreground"><span className="inline-flex items-center gap-1.5"><Clock3 className="size-4" /> {minutes} min</span><span>{module.lessons.length} lessons + quiz</span></div>
              <div className="mt-6"><div className="mb-2 flex justify-between text-xs font-semibold"><span className="text-muted-foreground">{moduleProgress.completed}/{moduleProgress.total} steps</span><span>{moduleProgress.percent}%</span></div><ProgressBar value={moduleProgress.percent} label={`${module.title} progress`} /></div>
              {moduleProgress.percent === 100 && <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-success"><Check className="size-4" /> {module.badge.name} earned</p>}
              <Link to="/learn/$moduleId" params={{ moduleId: module.id }} className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground transition hover:opacity-90">
                {moduleProgress.completed === 0 ? "Start module" : moduleProgress.percent === 100 ? "Review module" : "Continue module"}<ArrowRight className="size-4" />
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}
