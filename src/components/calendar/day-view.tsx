"use client";

import { Appointment } from "@/types";
import { Employee, Resource } from "@/types";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { TimeColumn } from "./time-column";
import { EntityColumn } from "./entity-column";
import { format } from "date-fns";

interface DayViewProps {
  date: Date;
  viewMode: "employees" | "resources";
  employees: Employee[];
  resources: Resource[];
  appointments: Appointment[];
  onAppointmentClick: (appointment: Appointment) => void;
}

export function DayView({ date, viewMode, employees, resources, appointments, onAppointmentClick }: DayViewProps) {
  const dateStr = format(date, "yyyy-MM-dd");
  const dayAppts = appointments.filter((a) => a.date === dateStr);

  if (viewMode === "employees") {
    return (
      <ScrollArea className="bg-white rounded-xl border border-border">
        <div className="flex" style={{ minHeight: "960px" }}>
          <TimeColumn />
          {employees.map((emp) => (
            <EntityColumn
              key={emp.id}
              id={emp.id}
              name={emp.name.split(" ")[0]}
              subtitle={emp.role}
              avatar={emp.avatar}
              color={emp.color}
              appointments={dayAppts.filter((a) => a.employee_id === emp.id)}
              onAppointmentClick={onAppointmentClick}
            />
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    );
  }

  return (
    <ScrollArea className="bg-white rounded-xl border border-border">
      <div className="flex" style={{ minHeight: "960px" }}>
        <TimeColumn />
        {resources.map((res) => (
          <EntityColumn
            key={res.id}
            id={res.id}
            name={res.name}
            subtitle={res.type === "room" ? "Sala" : "Equipo"}
            color={res.color}
            appointments={dayAppts.filter((a) => a.resource_id === res.id)}
            onAppointmentClick={onAppointmentClick}
          />
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}
