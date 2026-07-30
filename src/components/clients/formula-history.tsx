"use client";

import { FormulaEntry } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FlaskConical } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";

interface FormulaHistoryProps {
  formulas: FormulaEntry[];
}

export function FormulaHistory({ formulas }: FormulaHistoryProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-2 pb-2">
        <FlaskConical className="w-4 h-4 text-gold" />
        <CardTitle className="text-sm font-medium">Historial de Formulas</CardTitle>
      </CardHeader>
      <CardContent>
        {formulas.length === 0 ? (
          <EmptyState title="Sin formulas registradas" icon={FlaskConical} />
        ) : (
          <div className="space-y-3">
            {formulas.map((entry, i) => (
              <div key={i} className="relative pl-4 border-l-2 border-beige">
                <div className="absolute left-[-5px] top-1 w-2 h-2 rounded-full bg-gold" />
                <p className="text-xs text-warm-gray">{entry.date} — {entry.service}</p>
                <p className="text-sm font-medium text-charcoal mt-0.5">{entry.formula}</p>
                {entry.notes && <p className="text-xs text-warm-gray mt-0.5">{entry.notes}</p>}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
