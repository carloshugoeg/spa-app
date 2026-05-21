"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock } from "lucide-react";
import { appointments } from "@/data/appointments";
import { employees } from "@/data/employees";
import { StatusBadge } from "@/components/shared/status-badge";

export function UpcomingList() {
  const today = "2026-02-26";
  const upcoming = appointments
    .filter((a) => a.date === today && (a.status === "confirmada" || a.status === "en_curso"))
    .sort((a, b) => a.start_time.localeCompare(b.start_time))
    .slice(0, 5);

  return (
    <Card className="col-span-full lg:col-span-2">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-warm-gray">Proximas Citas</CardTitle>
        <Clock className="w-4 h-4 text-warm-gray" />
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {upcoming.map((apt) => {
            const emp = employees.find((e) => e.id === apt.employee_id);
            return (
              <div key={apt.id} className="flex items-center gap-3 p-3 rounded-lg bg-cream">
                <div className="text-center min-w-[3.5rem]">
                  <div className="text-sm font-semibold text-charcoal">{apt.start_time}</div>
                  <div className="text-[10px] text-warm-gray">{apt.end_time}</div>
                </div>
                <div className="w-1 h-10 rounded-full" style={{ backgroundColor: emp?.color || "#C9A96E" }} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-charcoal truncate">{apt.client_name}</p>
                  <p className="text-xs text-warm-gray truncate">
                    {apt.items[0]?.service_name} · {emp?.name}
                  </p>
                </div>
                <StatusBadge status={apt.status} />
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
