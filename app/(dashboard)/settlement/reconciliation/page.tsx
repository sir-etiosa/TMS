import { PageHeader } from "@/components/ui/PageHeader";
import { ReconciliationTable } from "@/components/settlement/ReconciliationTable";

export default function ReconciliationPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Reconciliation"
        description="Ledger entries matching debits to credits for each settlement batch."
      />
      <ReconciliationTable />
    </div>
  );
}
