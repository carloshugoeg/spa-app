"use client";

import { Client } from "@/types";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, Calendar } from "lucide-react";

interface ClientDetailHeaderProps {
  client: Client;
}

export function ClientDetailHeader({ client }: ClientDetailHeaderProps) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-start gap-4">
          <Avatar className="w-16 h-16">
            <AvatarFallback className="bg-beige text-charcoal text-xl font-semibold">
              {client.name.split(" ").map((n) => n[0]).join("")}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <h2 className="text-xl font-semibold text-charcoal">{client.name}</h2>
            <div className="mt-2 space-y-1">
              <div className="flex items-center gap-2 text-sm text-warm-gray">
                <Phone className="w-4 h-4" />
                {client.phone}
              </div>
              <div className="flex items-center gap-2 text-sm text-warm-gray">
                <Mail className="w-4 h-4" />
                {client.email}
              </div>
              <div className="flex items-center gap-2 text-sm text-warm-gray">
                <Calendar className="w-4 h-4" />
                Cliente desde {client.created_at}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
