"use client";

import { Client } from "@/types";
import { appointments } from "@/data/appointments";
import { Card, CardContent } from "@/components/ui/card";
import { formatMXN } from "@/lib/constants";
import { DollarSign, Calendar, XCircle, TrendingUp } from "lucide-react";

interface ClientStatsProps {
  client: Client;
}

export function ClientStats({ client }: ClientStatsProps) {
  const clientAppts = appointments.filter((a) => a.client_id === client.id);
  const completedAppts = clientAppts.filter((a) => a.status === "completada");
  const avgSpend = completedAppts.length > 0
    ? Math.round(completedAppts.reduce((sum, a) => sum + a.total_amount, 0) / completedAppts.length)
    : 0;

  const stats = [
    { label: "Valor de Vida", value: formatMXN(client.ltv), icon: DollarSign, color: "text-emerald-500" },
    { label: "Visitas", value: String(completedAppts.length), icon: Calendar, color: "text-blue-500" },
    { label: "No-Shows", value: String(client.no_show_count), icon: XCircle, color: "text-red-500" },
    { label: "Gasto Promedio", value: formatMXN(avgSpend), icon: TrendingUp, color: "text-gold" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2 mb-1">
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
              <span className="text-xs text-warm-gray">{stat.label}</span>
            </div>
            <p className="text-lg font-bold text-charcoal">{stat.value}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
