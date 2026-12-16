import { PageHeader } from "@/components/ui/PageHeader";
import { AgentsTable } from "@/components/customers/AgentsTable";

export default function AgentsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Agents & Aggregators"
        description="Field agents and aggregator partners managing merchant relationships."
      />
      <AgentsTable />
    </div>
  );
}
