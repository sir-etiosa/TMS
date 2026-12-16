import { PageHeader } from "@/components/ui/PageHeader";
import { TransactionsTable } from "@/components/transactions/TransactionsTable";

export default function TransfersPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Pay With Transfer"
        description="Bank-transfer activity routed through NIBSS and partner switches."
      />
      <TransactionsTable
        channel="transfer"
        title="Transfer transactions"
        description="Most recent transfer-channel activity."
      />
    </div>
  );
}
