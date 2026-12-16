"use client";

import { useDisputes } from "@/lib/api-client/disputes";
import { ApiTablePage } from "@/components/patterns/ApiTablePage";
import { TableCaption } from "@/components/patterns/TableCaption";
import { Pill } from "@/components/ui/Pill";
import { formatNaira } from "@/lib/format/currency";
import { timeAgo } from "@/lib/format/time-ago";
import type { Column } from "@/components/ui/Table";
import type { Dispute, DisputeStatus } from "@/lib/types/dispute";

const SEVERITY: Record<DisputeStatus, "ok" | "warn" | "bad" | "neutral"> = {
  open: "bad",
  under_review: "warn",
  resolved: "ok",
  rejected: "neutral",
};

const columns: Column<Dispute>[] = [
  { header: "Transaction", cell: (d) => d.transactionId, className: "font-mono" },
  { header: "Reason", cell: (d) => d.reason },
  { header: "Amount", cell: (d) => formatNaira(d.amount) },
  {
    header: "Status",
    cell: (d) => <Pill severity={SEVERITY[d.status]}>{d.status}</Pill>,
  },
  { header: "Raised", cell: (d) => timeAgo(d.raisedAt) },
];

export function DisputesTable() {
  const { data, loading } = useDisputes();

  return (
    <ApiTablePage
      rows={data}
      loading={loading}
      columns={columns}
      rowKey={(d) => d.id}
      emptyTitle="No disputes open"
      emptyDescription="Disputes and reversals raised by customers will show up here."
      caption={
        <TableCaption
          title="Disputes & reversals"
          description={`${data.length} cases on record.`}
        />
      }
    />
  );
}
