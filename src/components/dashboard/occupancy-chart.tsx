"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { resources } from "@/data/resources";
import { appointments } from "@/data/appointments";

export function OccupancyChart() {
  const today = "2026-02-26";
  const todayAppts = appointments.filter((a) => a.date === today);

  const occupancy = resources.map((res) => {
    const resAppts = todayAppts.filter((a) => a.resource_id === res.id);
    const totalMinutes = resAppts.reduce((sum, a) => {
      const [sh, sm] = a.start_time.split(":").map(Number);
      const [eh, em] = a.end_time.split(":").map(Number);
      return sum + (eh * 60 + em - (sh * 60 + sm));
    }, 0);
    const availableMinutes = 9 * 60;
    const pct = Math.min(100, Math.round((totalMinutes / availableMinutes) * 100));
    return { ...res, pct, hours: (totalMinutes / 60).toFixed(1) };
  });

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-warm-gray">Ocupacion de Salas</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {occupancy.map((res) => (
            <div key={res.id}>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-medium text-charcoal">{res.name}</span>
                <span className="text-warm-gray">{res.hours}h / {res.pct}%</span>
              </div>
              <div className="h-2 bg-beige rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${res.pct}%`, backgroundColor: res.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
