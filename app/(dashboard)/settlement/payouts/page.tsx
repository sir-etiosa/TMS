import { PageHeader } from "@/components/ui/PageHeader";
import { PayoutsTable } from "@/components/settlement/PayoutsTable";

export default function PayoutsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Settlement & Payouts"
        description="Funds settled to merchants, batch and instant."
      />
      <PayoutsTable
        title="Settlements"
        description="Most recent merchant payouts."
      />
    </div>
  );
}
