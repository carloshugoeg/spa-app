import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface DurationBadgeProps {
  minutes: number;
  className?: string;
}

export function DurationBadge({ minutes, className }: DurationBadgeProps) {
  return (
    <span className={cn("inline-flex items-center gap-1 text-xs text-warm-gray", className)}>
      <Clock className="w-3.5 h-3.5" />
      {minutes} min
    </span>
  );
}
