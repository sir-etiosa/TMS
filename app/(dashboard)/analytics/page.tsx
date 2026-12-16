import { PageHeader } from "@/components/ui/PageHeader";
import { StatCardsRow } from "@/components/dashboard/StatCardsRow";
import { HourlyChart } from "@/components/dashboard/HourlyChart";
import { BankTable } from "@/components/dashboard/BankTable";

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Analytics & Reports"
        description="Network performance over time, in one place."
      />
      <StatCardsRow />
      <HourlyChart />
      <BankTable />
    </div>
  );
}
