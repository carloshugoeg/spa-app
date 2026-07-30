"use client";

import { Service } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PriceDisplay } from "@/components/shared/price-display";
import { DurationBadge } from "@/components/shared/duration-badge";

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="pt-5">
        <div className="flex items-start justify-between mb-2">
          <Badge variant="secondary" className="text-xs">{service.category}</Badge>
          {service.requires_resource && (
            <Badge variant="outline" className="text-[10px]">
              {service.resource_type === "room" ? "Sala" : "Equipo"}
            </Badge>
          )}
        </div>
        <h3 className="font-semibold text-charcoal mt-2">{service.name}</h3>
        <div className="flex items-center justify-between mt-3">
          <DurationBadge minutes={service.duration} />
          <PriceDisplay amount={service.price} size="md" />
        </div>
      </CardContent>
    </Card>
  );
}
