"use client";

import { ChevronLeft, ChevronRight, Users, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { es } from "date-fns/locale";

interface CalendarHeaderProps {
  currentDate: Date;
  onDateChange: (date: Date) => void;
  viewMode: "employees" | "resources";
  onViewModeChange: (mode: "employees" | "resources") => void;
  viewType: "day" | "week";
  onViewTypeChange: (type: "day" | "week") => void;
  onNewAppointment: () => void;
}

export function CalendarHeader({
  currentDate,
  onDateChange,
  viewMode,
  onViewModeChange,
  viewType,
  onViewTypeChange,
  onNewAppointment,
}: CalendarHeaderProps) {
  const goToday = () => onDateChange(new Date(2026, 1, 26));
  const goPrev = () => {
    const d = new Date(currentDate);
    d.setDate(d.getDate() - (viewType === "week" ? 7 : 1));
    onDateChange(d);
  };
  const goNext = () => {
    const d = new Date(currentDate);
    d.setDate(d.getDate() + (viewType === "week" ? 7 : 1));
    onDateChange(d);
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={goToday}>
          Hoy
        </Button>
        <div className="flex items-center">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={goPrev}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={goNext}>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
        <h2 className="text-lg font-semibold text-charcoal capitalize">
          {format(currentDate, viewType === "week" ? "'Semana del' d 'de' MMMM" : "EEEE d 'de' MMMM, yyyy", { locale: es })}
        </h2>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex bg-beige rounded-lg p-0.5">
          <Button
            variant={viewMode === "employees" ? "default" : "ghost"}
            size="sm"
            className={viewMode === "employees" ? "bg-white shadow-sm text-charcoal hover:bg-white" : "text-warm-gray hover:text-charcoal hover:bg-transparent"}
            onClick={() => onViewModeChange("employees")}
          >
            <Users className="w-4 h-4 mr-1.5" />
            Empleados
          </Button>
          <Button
            variant={viewMode === "resources" ? "default" : "ghost"}
            size="sm"
            className={viewMode === "resources" ? "bg-white shadow-sm text-charcoal hover:bg-white" : "text-warm-gray hover:text-charcoal hover:bg-transparent"}
            onClick={() => onViewModeChange("resources")}
          >
            <Building2 className="w-4 h-4 mr-1.5" />
            Recursos
          </Button>
        </div>

        <div className="flex bg-beige rounded-lg p-0.5">
          <Button
            variant={viewType === "day" ? "default" : "ghost"}
            size="sm"
            className={viewType === "day" ? "bg-white shadow-sm text-charcoal hover:bg-white" : "text-warm-gray hover:text-charcoal hover:bg-transparent"}
            onClick={() => onViewTypeChange("day")}
          >
            Dia
          </Button>
          <Button
            variant={viewType === "week" ? "default" : "ghost"}
            size="sm"
            className={viewType === "week" ? "bg-white shadow-sm text-charcoal hover:bg-white" : "text-warm-gray hover:text-charcoal hover:bg-transparent"}
            onClick={() => onViewTypeChange("week")}
          >
            Semana
          </Button>
        </div>

        <Button className="bg-gold hover:bg-gold-dark text-white" size="sm" onClick={onNewAppointment}>
          + Nueva Cita
        </Button>
      </div>
    </div>
  );
}
