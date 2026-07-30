"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";

export interface PaymentLine {
  method: string;
  amount: string;
}

interface PaymentSectionProps {
  payments: PaymentLine[];
  onChange: (payments: PaymentLine[]) => void;
  total: number;
}

export function PaymentSection({ payments, onChange, total }: PaymentSectionProps) {
  const addPayment = () => {
    const remaining = total - payments.reduce((sum, p) => sum + (parseFloat(p.amount) || 0), 0);
    onChange([...payments, { method: "efectivo", amount: remaining > 0 ? String(Math.round(remaining)) : "0" }]);
  };

  const removePayment = (index: number) => {
    onChange(payments.filter((_, i) => i !== index));
  };

  const updatePayment = (index: number, field: keyof PaymentLine, value: string) => {
    const updated = [...payments];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Label className="text-xs font-semibold text-warm-gray uppercase tracking-wide">Metodo de Pago</Label>
        {payments.length < 3 && (
          <Button variant="ghost" size="sm" className="h-7 text-xs text-gold" onClick={addPayment}>
            <Plus className="w-3.5 h-3.5 mr-1" />
            Dividir
          </Button>
        )}
      </div>

      {payments.map((payment, i) => (
        <div key={i} className="flex items-center gap-2">
          <Select value={payment.method} onValueChange={(v) => updatePayment(i, "method", v)}>
            <SelectTrigger className="w-32 h-9 text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="efectivo">Efectivo</SelectItem>
              <SelectItem value="tarjeta">Tarjeta</SelectItem>
              <SelectItem value="transferencia">Transferencia</SelectItem>
            </SelectContent>
          </Select>
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-warm-gray">$</span>
            <Input
              value={payment.amount}
              onChange={(e) => updatePayment(i, "amount", e.target.value)}
              className="pl-7 h-9 text-sm tabular-nums"
            />
          </div>
          {payments.length > 1 && (
            <Button variant="ghost" size="icon" className="h-9 w-9 text-warm-gray hover:text-red-500" onClick={() => removePayment(i)}>
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
        </div>
      ))}
    </div>
  );
}
