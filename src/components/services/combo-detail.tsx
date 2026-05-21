"use client";

import { combos, services } from "@/data/services";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PriceDisplay } from "@/components/shared/price-display";
import { DurationBadge } from "@/components/shared/duration-badge";
import { formatMXN } from "@/lib/constants";

export function ComboDetail() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {combos.map((combo) => {
        const savings = combo.original_price - combo.combo_price;
        return (
          <Card key={combo.id} className="hover:shadow-md transition-shadow">
            <CardContent className="pt-5">
              <div className="flex items-start justify-between mb-2">
                <Badge className="bg-gold/10 text-gold border-gold/30 text-xs">Combo</Badge>
                <Badge variant="secondary" className="text-xs text-emerald-600 bg-emerald-50">
                  Ahorra {formatMXN(savings)}
                </Badge>
              </div>
              <h3 className="font-semibold text-charcoal mt-2">{combo.name}</h3>
              <div className="mt-3 space-y-1.5">
                {combo.services.map((svcId) => {
                  const svc = services.find((s) => s.id === svcId);
                  return svc ? (
                    <div key={svcId} className="flex items-center gap-2 text-xs">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                      <span className="text-warm-gray">{svc.name}</span>
                    </div>
                  ) : null;
                })}
              </div>
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
                <DurationBadge minutes={combo.total_duration} />
                <div className="text-right">
                  <PriceDisplay amount={combo.combo_price} size="md" />
                  <p className="text-xs text-warm-gray line-through">{formatMXN(combo.original_price)}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
