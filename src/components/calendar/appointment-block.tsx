"use client";

import { Appointment } from "@/types";
import { getSlotIndex, SLOT_HEIGHT } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface AppointmentBlockProps {
  appointment: Appointment;
  color: string;
  onClick: (appointment: Appointment) => void;
}

export function AppointmentBlock({ appointment, color, onClick }: AppointmentBlockProps) {
  const startIdx = getSlotIndex(appointment.start_time);
  const endIdx = getSlotIndex(appointment.end_time);
  const slots = endIdx - startIdx;
  const top = startIdx * SLOT_HEIGHT;
  const height = Math.max(slots * SLOT_HEIGHT - 2, SLOT_HEIGHT - 2);

  const isCompleted = appointment.status === "completada";
  const isNoShow = appointment.status === "no_show";

  return (
    <button
      onClick={() => onClick(appointment)}
      className={cn(
        "absolute left-1 right-1 rounded-lg px-2 py-1.5 text-left overflow-hidden transition-all hover:shadow-md cursor-pointer border-l-[3px]",
        isCompleted && "opacity-60",
        isNoShow && "opacity-40"
      )}
      style={{
        top: `${top}px`,
        height: `${height}px`,
        borderLeftColor: color,
        backgroundColor: `${color}15`,
      }}
    >
      <p className="text-xs font-semibold text-charcoal truncate">{appointment.client_name}</p>
      <p className="text-[10px] text-warm-gray truncate">{appointment.items[0]?.service_name}</p>
      <p className="text-[10px] text-warm-gray">
        {appointment.start_time} - {appointment.end_time}
      </p>
    </button>
  );
}
