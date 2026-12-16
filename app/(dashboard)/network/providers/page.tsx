import { PageHeader } from "@/components/ui/PageHeader";
import { SwitchesTable } from "@/components/network/SwitchesTable";

export default function ProvidersPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="API & Provider Health"
        description="Upstream bank and switch APIs the fleet depends on."
      />
      <SwitchesTable
        title="Provider APIs"
        description="Same upstream connections, viewed as integration endpoints."
      />
    </div>
  );
}
