"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "lucide-react";
import { appointments } from "@/data/appointments";

export function TodaySummary() {
  const today = "2026-02-26";
  const todayAppts = appointments.filter((a) => a.date === today);
  const completed = todayAppts.filter((a) => a.status === "completada").length;
  const total = todayAppts.length;
  const inProgress = todayAppts.filter((a) => a.status === "en_curso").length;
  const upcoming = todayAppts.filter((a) => a.status === "confirmada").length;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-warm-gray">Citas de Hoy</CardTitle>
        <Calendar className="w-4 h-4 text-warm-gray" />
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold text-charcoal">{total}</div>
        <div className="mt-3 h-2 bg-beige rounded-full overflow-hidden">
          <div className="h-full bg-gold rounded-full transition-all" style={{ width: `${pct}%` }} />
        </div>
        <div className="flex justify-between mt-2 text-xs text-warm-gray">
          <span>{completed} completadas</span>
          <span>{inProgress} en curso</span>
          <span>{upcoming} pendientes</span>
        </div>
      </CardContent>
    </Card>
  );
}
