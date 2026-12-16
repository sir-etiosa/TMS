"use client";

import { useMemo } from "react";
import { usePayouts } from "@/lib/api-client/payouts";
import { ApiTablePage } from "@/components/patterns/ApiTablePage";
import { TableCaption } from "@/components/patterns/TableCaption";
import { Pill } from "@/components/ui/Pill";
import { formatNaira } from "@/lib/format/currency";
import { timeAgo } from "@/lib/format/time-ago";
import type { Column } from "@/components/ui/Table";
import type { Payout, PayoutStatus } from "@/lib/types/payout";

const SEVERITY: Record<PayoutStatus, "ok" | "warn" | "bad"> = {
  paid: "ok",
  pending: "warn",
  failed: "bad",
};

const columns: Column<Payout>[] = [
  { header: "Merchant", cell: (p) => p.merchantId, className: "font-mono" },
  { header: "Amount", cell: (p) => formatNaira(p.amount) },
  {
    header: "Status",
    cell: (p) => <Pill severity={SEVERITY[p.status]}>{p.status}</Pill>,
  },
  { header: "Type", cell: (p) => (p.isInstant ? "Instant" : "Batch") },
  { header: "When", cell: (p) => timeAgo(p.date) },
];

interface PayoutsTableProps {
  instantOnly?: boolean;
  title: string;
  description: string;
}

export function PayoutsTable(props: PayoutsTableProps) {
  const { instantOnly, title, description } = props;
  const { data, loading } = usePayouts();

  const rows = useMemo(
    () => (instantOnly ? data.filter((p) => p.isInstant) : data),
    [data, instantOnly],
  );

  return (
    <ApiTablePage
      rows={rows}
      loading={loading}
      columns={columns}
      rowKey={(p) => p.id}
      emptyTitle="No payouts yet"
      emptyDescription="Merchant settlements will show up here."
      caption={<TableCaption title={title} description={description} />}
    />
  );
}
