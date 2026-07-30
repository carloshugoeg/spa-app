"use client";

import Link from "next/link";
import { Client } from "@/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { formatMXN } from "@/lib/constants";
import { AlertTriangle, ChevronRight } from "lucide-react";

interface ClientTableProps {
  clients: Client[];
}

export function ClientTable({ clients }: ClientTableProps) {
  return (
    <div className="bg-white rounded-xl border border-border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Cliente</TableHead>
            <TableHead className="hidden md:table-cell">Telefono</TableHead>
            <TableHead className="hidden lg:table-cell">Ultima Visita</TableHead>
            <TableHead className="hidden md:table-cell text-right">LTV</TableHead>
            <TableHead className="hidden lg:table-cell text-center">No-Shows</TableHead>
            <TableHead className="w-10" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {clients.map((client) => (
            <TableRow key={client.id} className="group">
              <TableCell>
                <Link href={`/clientes/${client.id}`} className="flex items-center gap-3">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-beige text-charcoal text-xs font-medium">
                      {client.name.split(" ").map((n) => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-sm font-medium text-charcoal truncate">{client.name}</p>
                      {client.allergies.length > 0 && <AlertTriangle className="w-3.5 h-3.5 text-red-500 shrink-0" />}
                    </div>
                    <p className="text-xs text-warm-gray truncate">{client.email}</p>
                  </div>
                </Link>
              </TableCell>
              <TableCell className="hidden md:table-cell text-sm text-warm-gray">{client.phone}</TableCell>
              <TableCell className="hidden lg:table-cell text-sm text-warm-gray">{client.last_visit}</TableCell>
              <TableCell className="hidden md:table-cell text-right text-sm font-medium text-charcoal">{formatMXN(client.ltv)}</TableCell>
              <TableCell className="hidden lg:table-cell text-center">
                {client.no_show_count > 0 ? (
                  <Badge variant="destructive" className="text-xs">{client.no_show_count}</Badge>
                ) : (
                  <span className="text-xs text-warm-gray">0</span>
                )}
              </TableCell>
              <TableCell>
                <Link href={`/clientes/${client.id}`}>
                  <ChevronRight className="w-4 h-4 text-warm-gray group-hover:text-charcoal transition-colors" />
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
