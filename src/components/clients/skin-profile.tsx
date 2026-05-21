"use client";

import { Client } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Droplets } from "lucide-react";

interface SkinProfileProps {
  client: Client;
}

export function SkinProfile({ client }: SkinProfileProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-2 pb-2">
        <Droplets className="w-4 h-4 text-gold" />
        <CardTitle className="text-sm font-medium">Perfil de Piel</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div>
            <p className="text-xs text-warm-gray">Tipo de piel</p>
            <Badge variant="secondary" className="mt-1">{client.skin_type}</Badge>
          </div>
          {client.allergies.length > 0 && (
            <div>
              <p className="text-xs text-warm-gray">Alergias</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {client.allergies.map((a) => (
                  <Badge key={a} variant="destructive" className="text-xs">{a}</Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
