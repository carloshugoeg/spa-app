export const TIME_SLOTS: string[] = [];
for (let h = 6; h <= 22; h++) {
  for (let m = 0; m < 60; m += 15) {
    if (h === 22 && m > 0) break;
    TIME_SLOTS.push(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
  }
}

export const SLOT_HEIGHT = 60;

export function formatMXN(amount: number): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export const STATUS_COLORS: Record<string, { bg: string; text: string; dot: string }> = {
  confirmada: { bg: "bg-blue-50", text: "text-blue-700", dot: "bg-blue-500" },
  en_curso: { bg: "bg-amber-50", text: "text-amber-700", dot: "bg-amber-500" },
  completada: { bg: "bg-emerald-50", text: "text-emerald-700", dot: "bg-emerald-500" },
  cancelada: { bg: "bg-gray-100", text: "text-gray-500", dot: "bg-gray-400" },
  no_show: { bg: "bg-red-50", text: "text-red-700", dot: "bg-red-500" },
  pendiente: { bg: "bg-orange-50", text: "text-orange-700", dot: "bg-orange-500" },
  pagado: { bg: "bg-emerald-50", text: "text-emerald-700", dot: "bg-emerald-500" },
  parcial: { bg: "bg-yellow-50", text: "text-yellow-700", dot: "bg-yellow-500" },
};

export const STATUS_LABELS: Record<string, string> = {
  confirmada: "Confirmada",
  en_curso: "En Curso",
  completada: "Completada",
  cancelada: "Cancelada",
  no_show: "No Show",
  pendiente: "Pendiente",
  pagado: "Pagado",
  parcial: "Parcial",
};

export function getSlotIndex(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return (h - 6) * 4 + Math.floor(m / 15);
}

export function slotToMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

export function minutesToSlot(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}
