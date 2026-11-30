import { createFileRoute, Link, Outlet, useLocation } from "@tanstack/react-router";
import { Award, BookOpen, LayoutDashboard, Lightbulb, Zap } from "lucide-react";
import { AppLogo } from "@/components/learning/AppLogo";
import { useProgress } from "@/contexts/ProgressContext";

export const Route = createFileRoute("/_app")({ component: AppShell });

const NAV = [
  { to: "/dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { to: "/learn", label: "Learn", Icon: BookOpen },
  { to: "/practice", label: "Practice", Icon: Lightbulb },
  { to: "/achievements", label: "Achievements", Icon: Award },
] as const;

function AppShell() {
  const { pathname } = useLocation();
  const { xp, level } = useProgress();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col bg-sidebar px-4 py-6 text-sidebar-foreground md:flex">
        <div className="px-2"><AppLogo inverse /></div>
        <p className="mt-3 px-2 text-xs leading-5 text-sidebar-muted">AI learning for grades 9–12</p>

        <nav className="mt-9 space-y-1.5" aria-label="Main navigation">
          {NAV.map(({ to, label, Icon }) => {
            const active = pathname.startsWith(to);
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold transition-colors ${
                  active ? "bg-sidebar-accent text-sidebar-foreground" : "text-sidebar-muted hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
                }`}
                aria-current={active ? "page" : undefined}
              >
                <Icon className={`size-5 ${active ? "text-hero-accent" : ""}`} aria-hidden="true" />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto rounded-2xl border border-sidebar-accent bg-sidebar-accent/50 p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-sm font-bold"><Zap className="size-4 text-accent" aria-hidden="true" /> Level {level.level}</span>
            <span className="text-xs text-sidebar-muted">{xp} XP</span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-sidebar-accent" role="progressbar" aria-label="Progress to next level" aria-valuemin={0} aria-valuemax={100} aria-valuenow={level.percent}>
            <div className="h-full rounded-full bg-hero-accent transition-[width] duration-500" style={{ width: `${level.percent}%` }} />
          </div>
          <p className="mt-2 text-xs text-sidebar-muted">{level.remainingXp} XP to level {level.level + 1}</p>
        </div>
      </aside>

      <div className="md:pl-64">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-background/95 px-4 py-3 backdrop-blur md:px-8">
          <div className="md:hidden"><AppLogo /></div>
          <p className="hidden text-sm font-semibold text-muted-foreground md:block">Your AI learning space</p>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-bold shadow-sm">
            <Zap className="size-4 text-primary" fill="currentColor" aria-hidden="true" />
            <span>{xp} XP</span>
            <span className="text-muted-foreground">· Level {level.level}</span>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl px-4 pb-28 pt-6 sm:px-6 md:px-8 md:pb-12 md:pt-8">
          <Outlet />
        </main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-border bg-card px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 shadow-lg md:hidden" aria-label="Mobile navigation">
        {NAV.map(({ to, label, Icon }) => {
          const active = pathname.startsWith(to);
          return (
            <Link key={to} to={to} className={`flex min-w-0 flex-col items-center gap-1 rounded-lg px-1 py-1.5 text-[11px] font-bold ${active ? "text-primary" : "text-muted-foreground"}`} aria-current={active ? "page" : undefined}>
              <Icon className="size-5" aria-hidden="true" />
              <span className="truncate">{label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
