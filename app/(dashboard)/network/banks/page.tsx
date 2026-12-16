import { PageHeader } from "@/components/ui/PageHeader";
import { BankTable } from "@/components/dashboard/BankTable";

export default function BanksPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Bank Performance"
        description="Acquiring bank volume and approval rates, read from each terminal's TID prefix."
      />
      <BankTable />
    </div>
  );
}
