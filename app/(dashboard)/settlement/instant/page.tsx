import { PageHeader } from "@/components/ui/PageHeader";
import { PayoutsTable } from "@/components/settlement/PayoutsTable";

export default function InstantSettlementPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Instant Settlement"
        description="Payouts settled immediately rather than in the daily batch."
      />
      <PayoutsTable
        instantOnly
        title="Instant settlements"
        description="Most recent same-day payouts."
      />
    </div>
  );
}
