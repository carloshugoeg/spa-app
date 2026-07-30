import { AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

interface AllergyBannerProps {
  allergies: string[];
  medicalNotes?: string;
  className?: string;
  compact?: boolean;
}

export function AllergyBanner({ allergies, medicalNotes, className, compact = false }: AllergyBannerProps) {
  if (allergies.length === 0 && !medicalNotes) return null;

  return (
    <div className={cn("bg-red-50 border border-red-200 rounded-lg", compact ? "px-3 py-2" : "p-4", className)}>
      <div className="flex items-start gap-2">
        <AlertTriangle className={cn("text-red-500 shrink-0", compact ? "w-4 h-4 mt-0.5" : "w-5 h-5")} />
        <div className="min-w-0">
          {allergies.length > 0 && (
            <div className={cn(compact ? "text-xs" : "text-sm")}>
              <span className="font-semibold text-red-700">Alergias: </span>
              <span className="text-red-600">{allergies.join(", ")}</span>
            </div>
          )}
          {medicalNotes && (
            <p className={cn("text-red-600 mt-1", compact ? "text-xs" : "text-sm")}>{medicalNotes}</p>
          )}
        </div>
      </div>
    </div>
  );
}
