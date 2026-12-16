import { PageHeader } from "@/components/ui/PageHeader";
import { ProvisioningTable } from "@/components/terminals/ProvisioningTable";

export default function ProvisioningPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Provisioning & Keys"
        description="Terminals staged for dispatch and their key rotation status."
      />
      <ProvisioningTable />
    </div>
  );
}
