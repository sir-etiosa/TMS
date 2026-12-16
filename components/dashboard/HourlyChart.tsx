"use client";

import { useMemo } from "react";
import { useTransactions } from "@/lib/api-client/transactions";
import { Card } from "@/components/ui/Card";

interface HourBucket {
  approved: number;
  declined: number;
}

function bucketByHour(
  transactions: { timestamp: string; status: string }[],
): HourBucket[] {
  const hours: HourBucket[] = Array.from({ length: 24 }, () => ({
    approved: 0,
    declined: 0,
  }));

  for (const txn of transactions) {
    const hour = new Date(txn.timestamp).getHours();
    if (txn.status === "approved") hours[hour].approved += 1;
    else if (txn.status === "declined") hours[hour].declined += 1;
  }

  return hours;
}

export function HourlyChart() {
  const { data: transactions, loading } = useTransactions();
  const buckets = useMemo(() => bucketByHour(transactions), [transactions]);

  if (loading) {
    return <Card className="p-5 text-sm text-text-muted">Loading chart…</Card>;
  }

  const max = Math.max(1, ...buckets.map((b) => b.approved + b.declined));

  return (
    <Card className="p-5">
      <p className="font-display text-sm font-semibold text-text">
        Card transactions by hour
      </p>
      <p className="mt-1 text-xs text-text-muted">
        Approved vs declined, last 24 hours
      </p>
      <div className="mt-5 flex h-28 items-end gap-1">
        {buckets.map((bucket, hour) => {
          const total = bucket.approved + bucket.declined;
          const heightPct = (total / max) * 100;

          return (
            <div key={hour} className="flex h-full flex-1 flex-col justify-end">
              <div
                className="flex w-full flex-col-reverse overflow-hidden rounded-t-sm"
                style={{ height: `${heightPct}%` }}
              >
                <div
                  className="w-full bg-accent"
                  style={{ flexGrow: bucket.approved }}
                />
                <div
                  className="w-full bg-bad"
                  style={{ flexGrow: bucket.declined }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex justify-between text-[10px] text-text-muted">
        <span>00:00</span>
        <span>06:00</span>
        <span>12:00</span>
        <span>18:00</span>
        <span>23:00</span>
      </div>
    </Card>
  );
}
