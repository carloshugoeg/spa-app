"use client";

import { Appointment } from "@/types";
import { TIME_SLOTS, SLOT_HEIGHT } from "@/lib/constants";
import { AppointmentBlock } from "./appointment-block";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface EntityColumnProps {
  id: string;
  name: string;
  subtitle?: string;
  avatar?: string;
  color: string;
  appointments: Appointment[];
  onAppointmentClick: (appointment: Appointment) => void;
}

export function EntityColumn({ name, subtitle, avatar, color, appointments, onAppointmentClick }: EntityColumnProps) {
  const hourSlots = TIME_SLOTS.filter((s) => s.endsWith(":00"));

  return (
    <div className="flex-1 min-w-[160px]">
      <div className="h-12 border-b border-border flex items-center justify-center gap-2 px-2 sticky top-0 bg-white z-10">
        {avatar && (
          <Avatar className="w-7 h-7">
            <AvatarFallback className="text-[10px] font-medium text-white" style={{ backgroundColor: color }}>
              {avatar}
            </AvatarFallback>
          </Avatar>
        )}
        <div className="text-center min-w-0">
          <p className="text-xs font-medium text-charcoal truncate">{name}</p>
          {subtitle && <p className="text-[10px] text-warm-gray truncate">{subtitle}</p>}
        </div>
      </div>

      <div className="relative">
        {hourSlots.map((slot) => (
          <div key={slot} className="border-b border-border" style={{ height: SLOT_HEIGHT * 4 }}>
            {[0, 1, 2, 3].map((q) => (
              <div
                key={q}
                className={q < 3 ? "border-b border-dashed border-border/50" : ""}
                style={{ height: SLOT_HEIGHT }}
              />
            ))}
          </div>
        ))}

        {appointments.map((apt) => (
          <AppointmentBlock
            key={apt.id}
            appointment={apt}
            color={color}
            onClick={onAppointmentClick}
          />
        ))}
      </div>
    </div>
  );
}
