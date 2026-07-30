"use client";

import { use } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { clients } from "@/data/clients";
import { ClientDetailHeader } from "@/components/clients/client-detail-header";
import { MedicalAlert } from "@/components/clients/medical-alert";
import { ClientStats } from "@/components/clients/client-stats";
import { SkinProfile } from "@/components/clients/skin-profile";
import { FormulaHistory } from "@/components/clients/formula-history";
import { AppointmentHistory } from "@/components/clients/appointment-history";

export default function ClienteDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const client = clients.find((c) => c.id === id);

  if (!client) {
    return (
      <AppShell>
        <div className="flex flex-col items-center justify-center py-20">
          <p className="text-lg text-warm-gray">Cliente no encontrado</p>
          <Button variant="outline" className="mt-4" asChild>
            <Link href="/clientes">Volver a clientes</Link>
          </Button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="mb-4">
        <Button variant="ghost" size="sm" className="text-warm-gray" asChild>
          <Link href="/clientes">
            <ArrowLeft className="w-4 h-4 mr-1.5" />
            Volver
          </Link>
        </Button>
      </div>

      <div className="space-y-4">
        <ClientDetailHeader client={client} />
        <MedicalAlert client={client} />
        <ClientStats client={client} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="space-y-4">
            <SkinProfile client={client} />
            <FormulaHistory formulas={client.formula_history} />
          </div>
          <AppointmentHistory clientId={client.id} />
        </div>
      </div>
    </AppShell>
  );
}
