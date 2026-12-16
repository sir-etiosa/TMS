"use client";

import { useReconciliation } from "@/lib/api-client/reconciliation";
import { ApiTablePage } from "@/components/patterns/ApiTablePage";
import { TableCaption } from "@/components/patterns/TableCaption";
import { Pill } from "@/components/ui/Pill";
import { formatNaira } from "@/lib/format/currency";
import type { Column } from "@/components/ui/Table";
import type { LedgerEntry } from "@/lib/types/ledger";

const columns: Column<LedgerEntry>[] = [
  { header: "Date", cell: (l) => new Date(l.date).toLocaleDateString() },
  { header: "Description", cell: (l) => l.description },
  { header: "Debit", cell: (l) => formatNaira(l.debit) },
  { header: "Credit", cell: (l) => formatNaira(l.credit) },
  {
    header: "Balanced",
    cell: (l) => (
      <Pill severity={l.balanced ? "ok" : "bad"}>
        {l.balanced ? "Balanced" : "Out of balance"}
      </Pill>
    ),
  },
];

export function ReconciliationTable() {
  const { data, loading } = useReconciliation();

  return (
    <ApiTablePage
      rows={data}
      loading={loading}
      columns={columns}
      rowKey={(l) => l.id}
      emptyTitle="No ledger entries"
      emptyDescription="Daily settlement and reconciliation batches will show up here."
      caption={
        <TableCaption
          title="Reconciliation"
          description="Debits and credits by settlement batch."
        />
      }
    />
  );
}
