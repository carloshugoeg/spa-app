"use client";

import { appointments } from "@/data/appointments";
import { employees } from "@/data/employees";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/shared/status-badge";
import { formatMXN } from "@/lib/constants";
import { History } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";

interface AppointmentHistoryProps {
  clientId: string;
}

export function AppointmentHistory({ clientId }: AppointmentHistoryProps) {
  const clientAppts = appointments
    .filter((a) => a.client_id === clientId)
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-2 pb-2">
        <History className="w-4 h-4 text-gold" />
        <CardTitle className="text-sm font-medium">Historial de Citas</CardTitle>
      </CardHeader>
      <CardContent>
        {clientAppts.length === 0 ? (
          <EmptyState title="Sin citas registradas" icon={History} />
        ) : (
          <div className="space-y-2">
            {clientAppts.map((apt) => {
              const emp = employees.find((e) => e.id === apt.employee_id);
              return (
                <div key={apt.id} className="flex items-center gap-3 p-3 rounded-lg bg-cream">
                  <div className="min-w-[4.5rem]">
                    <p className="text-xs font-medium text-charcoal">{apt.date}</p>
                    <p className="text-[10px] text-warm-gray">{apt.start_time}</p>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-charcoal truncate">{apt.items[0]?.service_name}</p>
                    <p className="text-xs text-warm-gray truncate">{emp?.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-charcoal">{formatMXN(apt.total_amount)}</p>
                    <StatusBadge status={apt.status} />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
