import { PageHeader } from "@/components/ui/PageHeader";
import { DisputesTable } from "@/components/transactions/DisputesTable";

export default function DisputesPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Disputes & Reversals"
        description="Chargebacks, duplicate charges, and fraud claims raised against transactions."
      />
      <DisputesTable />
    </div>
  );
}
