"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CalendarPlus, UserPlus, Sparkles, Calendar } from "lucide-react";

const actions = [
  { label: "Nueva Cita", icon: CalendarPlus, href: "/calendario" },
  { label: "Registrar Cliente", icon: UserPlus, href: "/clientes" },
  { label: "Ver Servicios", icon: Sparkles, href: "/servicios" },
  { label: "Calendario", icon: Calendar, href: "/calendario" },
];

export function QuickActions() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-warm-gray">Accesos Rapidos</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-2">
          {actions.map((action) => (
            <Button
              key={action.label}
              variant="outline"
              className="h-auto py-3 flex flex-col items-center gap-2 bg-cream hover:bg-beige border-none"
              asChild
            >
              <Link href={action.href}>
                <action.icon className="w-5 h-5 text-gold" />
                <span className="text-xs font-medium text-charcoal">{action.label}</span>
              </Link>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
