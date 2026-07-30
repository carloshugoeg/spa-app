"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { CalendarHeader } from "@/components/calendar/calendar-header";
import { DayView } from "@/components/calendar/day-view";
import { WeekView } from "@/components/calendar/week-view";
import { NewAppointmentModal } from "@/components/calendar/new-appointment-modal";
import { POSDrawer } from "@/components/pos/pos-drawer";
import { employees } from "@/data/employees";
import { resources } from "@/data/resources";
import { appointments } from "@/data/appointments";
import { Appointment } from "@/types";

export default function CalendarioPage() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 1, 26));
  const [viewMode, setViewMode] = useState<"employees" | "resources">("employees");
  const [viewType, setViewType] = useState<"day" | "week">("day");
  const [showNewModal, setShowNewModal] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);

  const handleAppointmentClick = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
  };

  return (
    <AppShell>
      <CalendarHeader
        currentDate={currentDate}
        onDateChange={setCurrentDate}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        viewType={viewType}
        onViewTypeChange={setViewType}
        onNewAppointment={() => setShowNewModal(true)}
      />

      {viewType === "day" ? (
        <DayView
          date={currentDate}
          viewMode={viewMode}
          employees={employees}
          resources={resources}
          appointments={appointments}
          onAppointmentClick={handleAppointmentClick}
        />
      ) : (
        <WeekView
          date={currentDate}
          appointments={appointments}
          onAppointmentClick={handleAppointmentClick}
        />
      )}

      <NewAppointmentModal open={showNewModal} onClose={() => setShowNewModal(false)} />

      <POSDrawer
        appointment={selectedAppointment}
        open={!!selectedAppointment}
        onClose={() => setSelectedAppointment(null)}
      />
    </AppShell>
  );
}
