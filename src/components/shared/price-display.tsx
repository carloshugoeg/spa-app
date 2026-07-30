import { formatMXN } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface PriceDisplayProps {
  amount: number;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function PriceDisplay({ amount, className, size = "md" }: PriceDisplayProps) {
  return (
    <span
      className={cn(
        "font-semibold text-charcoal tabular-nums",
        size === "sm" && "text-sm",
        size === "md" && "text-base",
        size === "lg" && "text-xl",
        className
      )}
    >
      {formatMXN(amount)}
    </span>
  );
}
