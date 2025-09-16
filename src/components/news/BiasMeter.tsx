import { cn } from "@/lib/utils";

interface BiasMeterProps {
  score: number;
  className?: string;
}

export default function BiasMeter({ score, className }: BiasMeterProps) {
  const percentage = Math.max(0, Math.min(100, (score + 5) * 10));

  return (
    <div className={cn("w-full", className)}>
      <div className="relative h-1.5 w-full rounded-full bg-muted">
        <div
          className="absolute top-1/2 size-3 -translate-y-1/2 -translate-x-1/2 rounded-full border-2 border-background bg-foreground shadow"
          style={{ left: `${percentage}%` }}
        />
      </div>
      <div className="mt-1.5 flex justify-between text-xs font-medium text-muted-foreground">
        <span>Left</span>
        <span>Center</span>
        <span>Right</span>
      </div>
    </div>
  );
}
