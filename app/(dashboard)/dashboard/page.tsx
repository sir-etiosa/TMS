import { getSession } from "@/lib/auth/session";
import { GreetingHeader } from "@/components/dashboard/GreetingHeader";
import { StatCardsRow } from "@/components/dashboard/StatCardsRow";
import { FleetHealthPanel } from "@/components/dashboard/FleetHealthPanel";
import { NeedsAttentionPanel } from "@/components/dashboard/NeedsAttentionPanel";
import { HourlyChart } from "@/components/dashboard/HourlyChart";
import { SwitchHealthPanel } from "@/components/dashboard/SwitchHealthPanel";
import { BankTable } from "@/components/dashboard/BankTable";
import { AttentionTerminalsTable } from "@/components/dashboard/AttentionTerminalsTable";

export default async function DashboardPage() {
  const session = await getSession();

  return (
    <div className="flex flex-col gap-6">
      <GreetingHeader name={session?.name ?? "there"} />
      <StatCardsRow />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr]">
        <FleetHealthPanel />
        <NeedsAttentionPanel />
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr]">
        <HourlyChart />
        <SwitchHealthPanel />
      </div>
      <BankTable />
      <AttentionTerminalsTable />
    </div>
  );
}
