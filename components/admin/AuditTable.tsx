"use client";

import { useAudit } from "@/lib/api-client/audit";
import { ApiTablePage } from "@/components/patterns/ApiTablePage";
import { TableCaption } from "@/components/patterns/TableCaption";
import { timeAgo } from "@/lib/format/time-ago";
import type { Column } from "@/components/ui/Table";
import type { AuditLogEntry } from "@/lib/types/audit";

const columns: Column<AuditLogEntry>[] = [
  { header: "Actor", cell: (a) => a.actor },
  { header: "Action", cell: (a) => a.action },
  { header: "Target", cell: (a) => a.target, className: "font-mono" },
  { header: "When", cell: (a) => timeAgo(a.timestamp) },
];

export function AuditTable() {
  const { data, loading } = useAudit();

  return (
    <ApiTablePage
      rows={data}
      loading={loading}
      columns={columns}
      rowKey={(a) => a.id}
      emptyTitle="No activity yet"
      emptyDescription="Administrative actions taken in this dashboard will show up here."
      caption={
        <TableCaption
          title="Audit trail"
          description={`${data.length} recorded actions.`}
        />
      }
    />
  );
}
