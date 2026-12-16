"use client";

import { useSwitches } from "@/lib/api-client/switches";
import { ApiTablePage } from "@/components/patterns/ApiTablePage";
import { TableCaption } from "@/components/patterns/TableCaption";
import { Pill } from "@/components/ui/Pill";
import type { Column } from "@/components/ui/Table";
import type { SwitchHealth, SwitchState } from "@/lib/types/switch";

const SEVERITY: Record<SwitchState, "ok" | "warn" | "bad"> = {
  Healthy: "ok",
  Slow: "warn",
  Failing: "bad",
};

const columns: Column<SwitchHealth>[] = [
  { header: "Switch", cell: (s) => s.name },
  { header: "Uptime", cell: (s) => `${s.uptimePct}%` },
  { header: "Avg response", cell: (s) => `${s.avgResponseMs} ms` },
  { header: "State", cell: (s) => <Pill severity={SEVERITY[s.state]}>{s.state}</Pill> },
];

interface SwitchesTableProps {
  title: string;
  description: string;
}

export function SwitchesTable({ title, description }: SwitchesTableProps) {
  const { data, loading } = useSwitches();

  return (
    <ApiTablePage
      rows={data}
      loading={loading}
      columns={columns}
      rowKey={(s) => s.id}
      emptyTitle="No switches configured"
      emptyDescription="Connected switches and provider APIs will show up here."
      caption={<TableCaption title={title} description={description} />}
    />
  );
}
