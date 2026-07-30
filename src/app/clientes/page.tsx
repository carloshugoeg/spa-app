"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { UserPlus } from "lucide-react";
import { ClientSearch } from "@/components/clients/client-search";
import { ClientTable } from "@/components/clients/client-table";
import { NewClientForm } from "@/components/clients/new-client-form";
import { clients } from "@/data/clients";

export default function ClientesPage() {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const filtered = clients.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search) ||
      c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppShell>
      <PageHeader title="Clientes" description={`${clients.length} clientes registrados`}>
        <Button className="bg-gold hover:bg-gold-dark text-white" onClick={() => setShowForm(true)}>
          <UserPlus className="w-4 h-4 mr-1.5" />
          Nuevo Cliente
        </Button>
      </PageHeader>

      <div className="mb-4">
        <ClientSearch value={search} onChange={setSearch} />
      </div>

      <ClientTable clients={filtered} />

      <NewClientForm open={showForm} onClose={() => setShowForm(false)} />
    </AppShell>
  );
}
