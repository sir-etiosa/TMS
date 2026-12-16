"use client";

import { useBanks } from "@/lib/api-client/banks";
import { Card } from "@/components/ui/Card";
import { Table, type Column } from "@/components/ui/Table";
import { formatNaira } from "@/lib/format/currency";
import type { Bank } from "@/lib/types/bank";

const columns: Column<Bank>[] = [
  { header: "Bank", cell: (bank) => bank.name },
  {
    header: "TID prefix",
    cell: (bank) => bank.tidPrefixes.join(", "),
    className: "font-mono",
  },
  { header: "Terminals", cell: (bank) => bank.terminalCount.toLocaleString() },
  { header: "Card txns", cell: (bank) => bank.txnCount.toLocaleString() },
  { header: "Value", cell: (bank) => formatNaira(bank.value) },
  { header: "Approval", cell: (bank) => `${bank.approvalRate}%` },
];

export function BankTable() {
  const { data: banks, loading } = useBanks();

  if (loading) {
    return <Card className="p-5 text-sm text-text-muted">Loading banks…</Card>;
  }

  return (
    <Card>
      <div className="p-5 pb-0">
        <p className="font-display text-sm font-semibold text-text">
          Acquiring banks
        </p>
        <p className="mt-1 text-xs text-text-muted">
          Bank read from the first four characters of the terminal ID.
        </p>
      </div>
      <Table rows={banks} columns={columns} rowKey={(bank) => bank.id} />
    </Card>
  );
}
