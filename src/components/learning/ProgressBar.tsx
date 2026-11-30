export function ProgressBar({ value, label, className = "" }: { value: number; label: string; className?: string }) {
  const safeValue = Math.max(0, Math.min(100, value));
  return (
    <div
      className={`h-2 overflow-hidden rounded-full bg-muted ${className}`}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={safeValue}
    >
      <div className="h-full rounded-full bg-primary transition-[width] duration-500" style={{ width: `${safeValue}%` }} />
    </div>
  );
}
