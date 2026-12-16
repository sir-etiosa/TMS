"use client";

import { useAgents } from "@/lib/api-client/agents";
import { ApiTablePage } from "@/components/patterns/ApiTablePage";
import { TableCaption } from "@/components/patterns/TableCaption";
import type { Column } from "@/components/ui/Table";
import type { Agent } from "@/lib/types/agent";

const columns: Column<Agent>[] = [
  { header: "Agent / Aggregator", cell: (a) => a.name },
  { header: "Merchants managed", cell: (a) => a.merchantsManaged },
  { header: "Terminals deployed", cell: (a) => a.terminalsDeployed },
];

export function AgentsTable() {
  const { data, loading } = useAgents();

  return (
    <ApiTablePage
      rows={data}
      loading={loading}
      columns={columns}
      rowKey={(a) => a.id}
      emptyTitle="No agents onboarded"
      emptyDescription="Field agents and aggregators managing merchants will show up here."
      caption={
        <TableCaption
          title="Agents & aggregators"
          description={`${data.length} agent networks active.`}
        />
      }
    />
  );
}
