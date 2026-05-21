"use client";

import { Appointment } from "@/types";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { TimeColumn } from "./time-column";
import { EntityColumn } from "./entity-column";
import { format, addDays, startOfWeek } from "date-fns";
import { es } from "date-fns/locale";

interface WeekViewProps {
  date: Date;
  appointments: Appointment[];
  onAppointmentClick: (appointment: Appointment) => void;
}

export function WeekView({ date, appointments, onAppointmentClick }: WeekViewProps) {
  const weekStart = startOfWeek(date, { weekStartsOn: 1 });
  const days = Array.from({ length: 6 }, (_, i) => addDays(weekStart, i));

  return (
    <ScrollArea className="bg-white rounded-xl border border-border">
      <div className="flex" style={{ minHeight: "960px" }}>
        <TimeColumn />
        {days.map((day) => {
          const dateStr = format(day, "yyyy-MM-dd");
          const dayAppts = appointments.filter((a) => a.date === dateStr);
          const isToday = dateStr === "2026-02-26";
          return (
            <EntityColumn
              key={dateStr}
              id={dateStr}
              name={format(day, "EEE d", { locale: es })}
              subtitle={isToday ? "Hoy" : undefined}
              color={isToday ? "#C9A96E" : "#A39E9B"}
              appointments={dayAppts}
              onAppointmentClick={onAppointmentClick}
            />
          );
        })}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}
