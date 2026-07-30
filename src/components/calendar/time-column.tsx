"use client";

import { TIME_SLOTS, SLOT_HEIGHT } from "@/lib/constants";

export function TimeColumn() {
  const hourSlots = TIME_SLOTS.filter((s) => s.endsWith(":00"));

  return (
    <div className="sticky left-0 z-10 bg-white w-16 shrink-0 border-r border-border">
      <div className="h-12 border-b border-border" />
      {hourSlots.map((slot) => (
        <div
          key={slot}
          className="relative border-b border-border"
          style={{ height: SLOT_HEIGHT * 4 }}
        >
          <span className="absolute -top-2.5 left-2 text-[10px] text-warm-gray font-medium">
            {slot}
          </span>
        </div>
      ))}
    </div>
  );
}
