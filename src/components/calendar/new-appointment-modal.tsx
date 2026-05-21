"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ClientSelector } from "./client-selector";
import { ServicePicker } from "./service-picker";
import { employees } from "@/data/employees";
import { resources } from "@/data/resources";
import { clients } from "@/data/clients";
import { services, addOns, combos } from "@/data/services";
import { formatMXN } from "@/lib/constants";

interface NewAppointmentModalProps {
  open: boolean;
  onClose: () => void;
}

export function NewAppointmentModal({ open, onClose }: NewAppointmentModalProps) {
  const [step, setStep] = useState(1);
  const [clientId, setClientId] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [selectedCombo, setSelectedCombo] = useState<string | null>(null);
  const [employeeId, setEmployeeId] = useState("");
  const [resourceId, setResourceId] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");

  const totalPrice = (() => {
    if (selectedCombo) {
      const combo = combos.find((c) => c.id === selectedCombo);
      const addOnTotal = selectedAddOns.reduce((sum, id) => sum + (addOns.find((a) => a.id === id)?.price || 0), 0);
      return (combo?.combo_price || 0) + addOnTotal;
    }
    const svcTotal = selectedServices.reduce((sum, id) => sum + (services.find((s) => s.id === id)?.price || 0), 0);
    const addOnTotal = selectedAddOns.reduce((sum, id) => sum + (addOns.find((a) => a.id === id)?.price || 0), 0);
    return svcTotal + addOnTotal;
  })();

  const handleClose = () => {
    setStep(1);
    setClientId("");
    setSelectedServices([]);
    setSelectedAddOns([]);
    setSelectedCombo(null);
    setEmployeeId("");
    setResourceId("");
    setTime("");
    setNotes("");
    onClose();
  };

  const timeSlots = Array.from({ length: 48 }, (_, i) => {
    const h = Math.floor(i / 4) + 9;
    const m = (i % 4) * 15;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  }).filter((t) => t <= "18:00");

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Nueva Cita</DialogTitle>
        </DialogHeader>

        <div className="flex gap-2 mb-4">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`flex-1 h-1.5 rounded-full ${s <= step ? "bg-gold" : "bg-beige"}`}
            />
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-4">
            <div>
              <Label className="text-sm font-medium mb-2 block">Cliente</Label>
              <ClientSelector value={clientId} onChange={setClientId} />
            </div>
            <div>
              <Label className="text-sm font-medium mb-2 block">Servicios</Label>
              <ServicePicker
                selectedServices={selectedServices}
                selectedAddOns={selectedAddOns}
                selectedCombo={selectedCombo}
                onServicesChange={setSelectedServices}
                onAddOnsChange={setSelectedAddOns}
                onComboChange={setSelectedCombo}
              />
            </div>
            {totalPrice > 0 && (
              <div className="flex justify-between items-center p-3 bg-cream rounded-lg">
                <span className="text-sm text-warm-gray">Total estimado</span>
                <span className="text-lg font-bold text-charcoal">{formatMXN(totalPrice)}</span>
              </div>
            )}
            <Button
              className="w-full bg-gold hover:bg-gold-dark text-white"
              disabled={!clientId || (selectedServices.length === 0 && !selectedCombo)}
              onClick={() => setStep(2)}
            >
              Continuar
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <Label className="text-sm font-medium mb-2 block">Horario</Label>
              <Select value={time} onValueChange={setTime}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar hora..." />
                </SelectTrigger>
                <SelectContent>
                  {timeSlots.map((t) => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-sm font-medium mb-2 block">Empleado</Label>
              <Select value={employeeId} onValueChange={setEmployeeId}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar empleado..." />
                </SelectTrigger>
                <SelectContent>
                  {employees.map((emp) => (
                    <SelectItem key={emp.id} value={emp.id}>{emp.name} — {emp.role}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-sm font-medium mb-2 block">Recurso / Sala</Label>
              <Select value={resourceId} onValueChange={setResourceId}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar recurso..." />
                </SelectTrigger>
                <SelectContent>
                  {resources.map((res) => (
                    <SelectItem key={res.id} value={res.id}>{res.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" onClick={() => setStep(1)}>Atras</Button>
              <Button
                className="flex-1 bg-gold hover:bg-gold-dark text-white"
                disabled={!time || !employeeId || !resourceId}
                onClick={() => setStep(3)}
              >
                Continuar
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div className="p-4 bg-cream rounded-lg space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-warm-gray">Cliente</span>
                <span className="font-medium text-charcoal">
                  {clients.find((c) => c.id === clientId)?.name || ""}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-warm-gray">Horario</span>
                <span className="font-medium text-charcoal">{time}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-warm-gray">Empleado</span>
                <span className="font-medium text-charcoal">{employees.find((e) => e.id === employeeId)?.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-warm-gray">Sala</span>
                <span className="font-medium text-charcoal">{resources.find((r) => r.id === resourceId)?.name}</span>
              </div>
              <div className="border-t border-border pt-2 flex justify-between">
                <span className="text-sm font-medium text-charcoal">Total</span>
                <span className="text-lg font-bold text-charcoal">{formatMXN(totalPrice)}</span>
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium mb-2 block">Notas</Label>
              <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Notas adicionales..." />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" onClick={() => setStep(2)}>Atras</Button>
              <Button className="flex-1 bg-gold hover:bg-gold-dark text-white" onClick={handleClose}>
                Confirmar Cita
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
