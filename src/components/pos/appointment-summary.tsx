"use client";

import { Appointment } from "@/types";
import { employees } from "@/data/employees";
import { resources } from "@/data/resources";
import { clients } from "@/data/clients";
import { StatusBadge } from "@/components/shared/status-badge";
import { AllergyBanner } from "@/components/shared/allergy-banner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface AppointmentSummaryProps {
  appointment: Appointment;
}

export function AppointmentSummary({ appointment }: AppointmentSummaryProps) {
  const employee = employees.find((e) => e.id === appointment.employee_id);
  const resource = resources.find((r) => r.id === appointment.resource_id);
  const client = clients.find((c) => c.id === appointment.client_id);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar className="w-10 h-10">
            <AvatarFallback className="bg-beige text-charcoal font-medium text-sm">
              {appointment.client_name.split(" ").map((n) => n[0]).join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold text-charcoal">{appointment.client_name}</p>
            <p className="text-xs text-warm-gray">
              {appointment.start_time} - {appointment.end_time} · {employee?.name}
            </p>
          </div>
        </div>
        <StatusBadge status={appointment.status} />
      </div>

      {resource && (
        <p className="text-xs text-warm-gray">
          Sala: <span className="font-medium text-charcoal">{resource.name}</span>
        </p>
      )}

      {client && (client.allergies.length > 0 || client.medical_notes) && (
        <AllergyBanner allergies={client.allergies} medicalNotes={client.medical_notes} compact />
      )}
    </div>
  );
}
