"use client";

import { useMemo } from "react";
import { useTransactions } from "@/lib/api-client/transactions";
import { ApiTablePage } from "@/components/patterns/ApiTablePage";
import { TableCaption } from "@/components/patterns/TableCaption";
import { TransactionStatusPill } from "./TransactionStatusPill";
import { formatNaira } from "@/lib/format/currency";
import { timeAgo } from "@/lib/format/time-ago";
import type { Column } from "@/components/ui/Table";
import type { Transaction, TransactionChannel } from "@/lib/types/transaction";

const columns: Column<Transaction>[] = [
  { header: "Terminal", cell: (t) => t.terminalId, className: "font-mono" },
  { header: "Channel", cell: (t) => t.channel },
  { header: "Amount", cell: (t) => formatNaira(t.amount) },
  {
    header: "Status",
    cell: (t) => <TransactionStatusPill status={t.status} />,
  },
  { header: "Switch", cell: (t) => t.switchUsed },
  { header: "When", cell: (t) => timeAgo(t.timestamp) },
];

interface TransactionsTableProps {
  channel?: TransactionChannel;
  title: string;
  description: string;
}

export function TransactionsTable(props: TransactionsTableProps) {
  const { channel, title, description } = props;
  const { data, loading } = useTransactions();

  const rows = useMemo(() => {
    const filtered = channel ? data.filter((t) => t.channel === channel) : data;
    return filtered.slice(0, 40);
  }, [data, channel]);

  return (
    <ApiTablePage
      rows={rows}
      loading={loading}
      columns={columns}
      rowKey={(t) => t.id}
      emptyTitle="No transactions yet"
      emptyDescription="Transactions matching this view will show up here."
      caption={<TableCaption title={title} description={description} />}
    />
  );
}
