import { BrainCircuit, Scale, Wrench } from "lucide-react";
import type { ModuleId } from "@/data/learning";

export function ModuleIcon({ moduleId, className = "size-6" }: { moduleId: ModuleId; className?: string }) {
  if (moduleId === "fundamentals") return <BrainCircuit className={className} aria-hidden="true" />;
  if (moduleId === "tools") return <Wrench className={className} aria-hidden="true" />;
  return <Scale className={className} aria-hidden="true" />;
}
