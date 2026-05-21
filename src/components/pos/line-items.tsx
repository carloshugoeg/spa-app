"use client";

import { Appointment } from "@/types";
import { formatMXN } from "@/lib/constants";
import { Separator } from "@/components/ui/separator";

interface LineItemsProps {
  appointment: Appointment;
  extraProducts: { name: string; price: number; quantity: number }[];
}

export function LineItems({ appointment, extraProducts }: LineItemsProps) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold text-warm-gray uppercase tracking-wide">Servicios</p>
      {appointment.items.map((item, i) => (
        <div key={i}>
          <div className="flex justify-between text-sm">
            <span className="text-charcoal">{item.service_name}</span>
            <span className="font-medium text-charcoal tabular-nums">{formatMXN(item.price_snapshot)}</span>
          </div>
          {item.add_ons.map((ao, j) => (
            <div key={j} className="flex justify-between text-xs text-warm-gray ml-4 mt-0.5">
              <span>+ {ao.name}</span>
              <span className="tabular-nums">{formatMXN(ao.price_snapshot)}</span>
            </div>
          ))}
        </div>
      ))}

      {extraProducts.length > 0 && (
        <>
          <Separator />
          <p className="text-xs font-semibold text-warm-gray uppercase tracking-wide">Productos</p>
          {extraProducts.map((prod, i) => (
            <div key={i} className="flex justify-between text-sm">
              <span className="text-charcoal">
                {prod.name} {prod.quantity > 1 && `x${prod.quantity}`}
              </span>
              <span className="font-medium text-charcoal tabular-nums">{formatMXN(prod.price * prod.quantity)}</span>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
