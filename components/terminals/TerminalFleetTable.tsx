"use client";

import { useTerminals } from "@/lib/api-client/terminals";
import { ApiTablePage } from "@/components/patterns/ApiTablePage";
import { TableCaption } from "@/components/patterns/TableCaption";
import { TerminalStatusPill } from "./TerminalStatusPill";
import { timeAgo } from "@/lib/format/time-ago";
import type { Column } from "@/components/ui/Table";
import type { Terminal } from "@/lib/types/terminal";

const columns: Column<Terminal>[] = [
  { header: "TID", cell: (t) => t.tid, className: "font-mono" },
  { header: "Model", cell: (t) => t.model },
  { header: "Location", cell: (t) => `${t.city}, ${t.state}` },
  { header: "Status", cell: (t) => <TerminalStatusPill status={t.status} /> },
  { header: "Last seen", cell: (t) => timeAgo(t.lastHeartbeat) },
  { header: "Battery", cell: (t) => `${t.batteryPct}%` },
  {
    header: "Firmware",
    cell: (t) => t.firmwareVersion,
    className: "font-mono",
  },
];

export function TerminalFleetTable() {
  const { data, loading } = useTerminals();

  return (
    <ApiTablePage
      rows={data}
      loading={loading}
      columns={columns}
      rowKey={(t) => t.id}
      emptyTitle="No terminals yet"
      emptyDescription="Provisioned terminals will show up here."
      caption={
        <TableCaption
          title="Terminal fleet"
          description={`${data.length.toLocaleString()} terminals across the network.`}
        />
      }
    />
  );
}
