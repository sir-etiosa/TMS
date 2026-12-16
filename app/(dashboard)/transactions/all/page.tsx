import { PageHeader } from "@/components/ui/PageHeader";
import { TransactionsTable } from "@/components/transactions/TransactionsTable";

export default function AllTransactionsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="All Transactions"
        description="Card and transfer activity across the fleet."
      />
      <TransactionsTable
        title="All transactions"
        description="Most recent activity across every channel."
      />
    </div>
  );
}
