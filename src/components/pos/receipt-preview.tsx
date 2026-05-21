"use client";

import { Appointment } from "@/types";
import { formatMXN } from "@/lib/constants";
import { Separator } from "@/components/ui/separator";

interface ReceiptPreviewProps {
  appointment: Appointment;
  extraProducts: { name: string; price: number; quantity: number }[];
}

export function ReceiptPreview({ appointment, extraProducts }: ReceiptPreviewProps) {
  const servicesTotal = appointment.items.reduce(
    (sum, item) => sum + item.price_snapshot + item.add_ons.reduce((s, ao) => s + ao.price_snapshot, 0),
    0
  );
  const productsTotal = extraProducts.reduce((sum, p) => sum + p.price * p.quantity, 0);
  const subtotal = servicesTotal + productsTotal;
  const tax = Math.round(subtotal * 0.16);
  const total = subtotal + tax;

  return (
    <div className="bg-white border border-border rounded-lg p-4 text-center space-y-3 font-mono text-xs">
      <div>
        <p className="text-sm font-bold text-charcoal">Koi Spa & Wellness</p>
        <p className="text-warm-gray">Recibo de Pago</p>
      </div>
      <Separator />
      <div className="text-left space-y-1">
        <p>Cliente: {appointment.client_name}</p>
        <p>Fecha: {appointment.date}</p>
        <p>Hora: {appointment.start_time}</p>
      </div>
      <Separator />
      <div className="text-left space-y-1">
        {appointment.items.map((item, i) => (
          <div key={i}>
            <div className="flex justify-between">
              <span>{item.service_name}</span>
              <span>{formatMXN(item.price_snapshot)}</span>
            </div>
            {item.add_ons.map((ao, j) => (
              <div key={j} className="flex justify-between text-warm-gray ml-2">
                <span>+ {ao.name}</span>
                <span>{formatMXN(ao.price_snapshot)}</span>
              </div>
            ))}
          </div>
        ))}
        {extraProducts.map((prod, i) => (
          <div key={i} className="flex justify-between">
            <span>{prod.name} x{prod.quantity}</span>
            <span>{formatMXN(prod.price * prod.quantity)}</span>
          </div>
        ))}
      </div>
      <Separator />
      <div className="text-left space-y-1">
        <div className="flex justify-between"><span>Subtotal</span><span>{formatMXN(subtotal)}</span></div>
        <div className="flex justify-between"><span>IVA 16%</span><span>{formatMXN(tax)}</span></div>
        <div className="flex justify-between font-bold text-sm">
          <span>TOTAL</span><span>{formatMXN(total)}</span>
        </div>
      </div>
      <Separator />
      <p className="text-warm-gray">Gracias por su visita</p>
    </div>
  );
}
