import { PageHeader } from "@/components/ui/PageHeader";
import { MerchantsTable } from "@/components/customers/MerchantsTable";

export default function MerchantsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Merchants"
        description="Businesses accepting payments through the Jet Soft Pay network."
      />
      <MerchantsTable />
    </div>
  );
}
