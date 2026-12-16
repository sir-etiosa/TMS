"use client";

import { useTerminals } from "@/lib/api-client/terminals";
import { Card } from "@/components/ui/Card";
import { Table, type Column } from "@/components/ui/Table";
import { Pill } from "@/components/ui/Pill";
import { timeAgo } from "@/lib/format/time-ago";
import type { Terminal } from "@/lib/types/terminal";

const columns: Column<Terminal>[] = [
  { header: "Terminal ID", cell: (t) => t.tid, className: "font-mono" },
  { header: "Model", cell: (t) => t.model },
  { header: "Location", cell: (t) => `${t.city}, ${t.state}` },
  { header: "Last seen", cell: (t) => timeAgo(t.lastHeartbeat) },
  { header: "Battery", cell: (t) => `${t.batteryPct}%` },
  {
    header: "Issue",
    cell: (t) =>
      t.openIssues[0] ? <Pill severity="bad">{t.openIssues[0]}</Pill> : "—",
  },
];

export function AttentionTerminalsTable() {
  const { data: terminals, loading } = useTerminals();

  if (loading) {
    return (
      <Card className="p-5 text-sm text-text-muted">Loading terminals…</Card>
    );
  }

  const flagged = terminals
    .filter((terminal) => terminal.openIssues.length > 0)
    .slice(0, 8);

  return (
    <Card>
      <div className="p-5 pb-0">
        <p className="font-display text-sm font-semibold text-text">
          Terminals needing attention
        </p>
        <p className="mt-1 text-xs text-text-muted">
          Offline, low power, failed key exchange, outdated firmware or
          repeated declines.
        </p>
      </div>
      <Table rows={flagged} columns={columns} rowKey={(t) => t.id} />
    </Card>
  );
}
