"use client";

import { addOns } from "@/data/services";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatMXN } from "@/lib/constants";
import { DurationBadge } from "@/components/shared/duration-badge";

export function AddonList() {
  return (
    <div className="bg-white rounded-xl border border-border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nombre</TableHead>
            <TableHead>Tiempo Extra</TableHead>
            <TableHead className="text-right">Precio</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {addOns.map((ao) => (
            <TableRow key={ao.id}>
              <TableCell className="font-medium text-charcoal">{ao.name}</TableCell>
              <TableCell>
                {ao.extra_duration > 0 ? (
                  <DurationBadge minutes={ao.extra_duration} />
                ) : (
                  <span className="text-xs text-warm-gray">Sin tiempo extra</span>
                )}
              </TableCell>
              <TableCell className="text-right font-medium text-charcoal">+{formatMXN(ao.price)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
