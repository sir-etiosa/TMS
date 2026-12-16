import { PageHeader } from "@/components/ui/PageHeader";
import { TransactionsTable } from "@/components/transactions/TransactionsTable";

export default function CardPerformancePage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Card Performance"
        description="Approval and decline behavior for card transactions."
      />
      <TransactionsTable
        channel="card"
        title="Card transactions"
        description="Most recent card-channel activity."
      />
    </div>
  );
}
