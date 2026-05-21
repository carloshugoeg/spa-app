"use client";

import { formatMXN } from "@/lib/constants";
import { Separator } from "@/components/ui/separator";

interface TotalsDisplayProps {
  subtotal: number;
}

export function TotalsDisplay({ subtotal }: TotalsDisplayProps) {
  const tax = Math.round(subtotal * 0.16);
  const total = subtotal + tax;

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-warm-gray">Subtotal</span>
        <span className="text-charcoal tabular-nums">{formatMXN(subtotal)}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-warm-gray">IVA (16%)</span>
        <span className="text-charcoal tabular-nums">{formatMXN(tax)}</span>
      </div>
      <Separator />
      <div className="flex justify-between">
        <span className="font-semibold text-charcoal">Total</span>
        <span className="text-xl font-bold text-charcoal tabular-nums">{formatMXN(total)}</span>
      </div>
    </div>
  );
}
