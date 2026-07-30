"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { services, addOns, combos } from "@/data/services";
import { formatMXN } from "@/lib/constants";
import { DurationBadge } from "@/components/shared/duration-badge";

interface ServicePickerProps {
  selectedServices: string[];
  selectedAddOns: string[];
  selectedCombo: string | null;
  onServicesChange: (ids: string[]) => void;
  onAddOnsChange: (ids: string[]) => void;
  onComboChange: (id: string | null) => void;
}

export function ServicePicker({
  selectedServices,
  selectedAddOns,
  selectedCombo,
  onServicesChange,
  onAddOnsChange,
  onComboChange,
}: ServicePickerProps) {
  const [tab, setTab] = useState("servicios");

  const toggleService = (id: string) => {
    onServicesChange(
      selectedServices.includes(id)
        ? selectedServices.filter((s) => s !== id)
        : [...selectedServices, id]
    );
  };

  const toggleAddOn = (id: string) => {
    onAddOnsChange(
      selectedAddOns.includes(id)
        ? selectedAddOns.filter((s) => s !== id)
        : [...selectedAddOns, id]
    );
  };

  const categories = [...new Set(services.map((s) => s.category))];

  return (
    <Tabs value={tab} onValueChange={setTab}>
      <TabsList className="w-full">
        <TabsTrigger value="servicios" className="flex-1">Servicios</TabsTrigger>
        <TabsTrigger value="addons" className="flex-1">Add-ons</TabsTrigger>
        <TabsTrigger value="combos" className="flex-1">Combos</TabsTrigger>
      </TabsList>

      <TabsContent value="servicios" className="mt-3 space-y-4 max-h-64 overflow-y-auto">
        {categories.map((cat) => (
          <div key={cat}>
            <p className="text-xs font-semibold text-warm-gray uppercase tracking-wide mb-2">{cat}</p>
            <div className="space-y-1">
              {services.filter((s) => s.category === cat).map((svc) => (
                <label key={svc.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-cream cursor-pointer">
                  <Checkbox
                    checked={selectedServices.includes(svc.id)}
                    onCheckedChange={() => toggleService(svc.id)}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-charcoal">{svc.name}</p>
                    <DurationBadge minutes={svc.duration} />
                  </div>
                  <span className="text-sm font-semibold text-charcoal">{formatMXN(svc.price)}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </TabsContent>

      <TabsContent value="addons" className="mt-3 space-y-1 max-h-64 overflow-y-auto">
        {addOns.map((ao) => (
          <label key={ao.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-cream cursor-pointer">
            <Checkbox
              checked={selectedAddOns.includes(ao.id)}
              onCheckedChange={() => toggleAddOn(ao.id)}
            />
            <div className="flex-1">
              <p className="text-sm font-medium text-charcoal">{ao.name}</p>
              {ao.extra_duration > 0 && <DurationBadge minutes={ao.extra_duration} />}
            </div>
            <span className="text-sm font-semibold text-charcoal">+{formatMXN(ao.price)}</span>
          </label>
        ))}
      </TabsContent>

      <TabsContent value="combos" className="mt-3 space-y-2 max-h-64 overflow-y-auto">
        {combos.map((combo) => (
          <label
            key={combo.id}
            className="flex items-start gap-3 p-3 rounded-lg border border-border hover:bg-cream cursor-pointer"
          >
            <Checkbox
              checked={selectedCombo === combo.id}
              onCheckedChange={() => onComboChange(selectedCombo === combo.id ? null : combo.id)}
            />
            <div className="flex-1">
              <p className="text-sm font-semibold text-charcoal">{combo.name}</p>
              <p className="text-xs text-warm-gray mt-1">
                {combo.services.map((sid) => services.find((s) => s.id === sid)?.name).join(" + ")}
              </p>
              <DurationBadge minutes={combo.total_duration} className="mt-1" />
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-charcoal">{formatMXN(combo.combo_price)}</p>
              <p className="text-xs text-warm-gray line-through">{formatMXN(combo.original_price)}</p>
            </div>
          </label>
        ))}
      </TabsContent>
    </Tabs>
  );
}
