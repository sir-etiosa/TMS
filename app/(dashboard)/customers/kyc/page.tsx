import { PageHeader } from "@/components/ui/PageHeader";
import { KycTable } from "@/components/customers/KycTable";

export default function KycPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="KYC Verification"
        description="Merchants whose identity verification is pending or failed."
      />
      <KycTable />
    </div>
  );
}
