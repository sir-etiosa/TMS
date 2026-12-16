import { PageHeader } from "@/components/ui/PageHeader";
import { SwitchesTable } from "@/components/network/SwitchesTable";

export default function RoutingPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Switches & Routing"
        description="Health of the payment switches terminals route through."
      />
      <SwitchesTable
        title="Switch health"
        description="Uptime and response time by switch, last 24 hours."
      />
    </div>
  );
}
