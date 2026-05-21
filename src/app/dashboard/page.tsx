import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/shared/page-header";
import { TodaySummary } from "@/components/dashboard/today-summary";
import { RevenueCard } from "@/components/dashboard/revenue-card";
import { UpcomingList } from "@/components/dashboard/upcoming-list";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { OccupancyChart } from "@/components/dashboard/occupancy-chart";

export default function DashboardPage() {
  return (
    <AppShell>
      <PageHeader title="Bienvenido a Koi" description="Resumen del dia" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <TodaySummary />
        <RevenueCard />
        <QuickActions />
        <OccupancyChart />
        <UpcomingList />
      </div>
    </AppShell>
  );
}
