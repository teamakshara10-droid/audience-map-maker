import { Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function AppLogo({ compact = false, inverse = false }: { compact?: boolean; inverse?: boolean }) {
  return (
    <Link to="/dashboard" className="inline-flex items-center gap-2.5 rounded-lg" aria-label="AIgnite dashboard">
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
        <Sparkles className="size-5" strokeWidth={2.2} aria-hidden="true" />
      </span>
      {!compact && (
        <span className={`font-display text-xl font-bold tracking-tight ${inverse ? "text-sidebar-foreground" : "text-foreground"}`}>
          AI<span className="text-primary">gnite</span>
        </span>
      )}
    </Link>
  );
}
