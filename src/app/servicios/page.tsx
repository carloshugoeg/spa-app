import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/shared/page-header";
import { ServicesTabs } from "@/components/services/services-tabs";

export default function ServiciosPage() {
  return (
    <AppShell>
      <PageHeader title="Catalogo de Servicios" description="Servicios, add-ons y combos disponibles" />
      <ServicesTabs />
    </AppShell>
  );
}
