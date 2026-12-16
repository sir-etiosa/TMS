"use client";

import { useTerminals } from "@/lib/api-client/terminals";
import { useTransactions } from "@/lib/api-client/transactions";
import { StatCard } from "@/components/ui/StatCard";
import { Card } from "@/components/ui/Card";
import { formatNaira } from "@/lib/format/currency";

export function StatCardsRow() {
  const { data: terminals, loading: loadingTerminals } = useTerminals();
  const { data: transactions, loading: loadingTxns } = useTransactions();

  if (loadingTerminals || loadingTxns) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} className="h-24 p-4 text-sm text-text-muted">
            Loading…
          </Card>
        ))}
      </div>
    );
  }

  const approved = transactions.filter((t) => t.status === "approved");
  const valueProcessed = approved.reduce((sum, t) => sum + t.amount, 0);
  const approvalRate = transactions.length
    ? (approved.length / transactions.length) * 100
    : 0;
  const transactingIds = new Set(transactions.map((t) => t.terminalId));
  const avgResponseMs =
    transactions.reduce((sum, t) => sum + t.responseMs, 0) /
    (transactions.length || 1);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        label="Value processed"
        value={formatNaira(valueProcessed)}
        note={`${approved.length} txns`}
      />
      <StatCard
        label="Card approval rate"
        value={`${approvalRate.toFixed(1)}%`}
      />
      <StatCard
        label="Terminals transacting"
        value={transactingIds.size.toLocaleString()}
        note={`of ${terminals.length.toLocaleString()} deployed`}
      />
      <StatCard
        label="Avg host response"
        value={`${(avgResponseMs / 1000).toFixed(1)}s`}
      />
    </div>
  );
}
