"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, TrendingUp } from "lucide-react";
import { formatMXN } from "@/lib/constants";
import { appointments } from "@/data/appointments";

export function RevenueCard() {
  const today = "2026-02-26";
  const todayAppts = appointments.filter((a) => a.date === today);
  const collected = todayAppts
    .filter((a) => a.payment_status === "pagado")
    .reduce((sum, a) => sum + a.total_amount, 0);
  const expected = todayAppts.reduce((sum, a) => sum + a.total_amount, 0);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-warm-gray">Ingresos del Dia</CardTitle>
        <DollarSign className="w-4 h-4 text-warm-gray" />
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold text-charcoal">{formatMXN(collected)}</div>
        <div className="flex items-center gap-1 mt-1">
          <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
          <span className="text-xs text-warm-gray">
            {formatMXN(expected)} esperado
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
