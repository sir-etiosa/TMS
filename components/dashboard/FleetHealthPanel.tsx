"use client";

import { useTerminals } from "@/lib/api-client/terminals";
import { Card } from "@/components/ui/Card";
import type { TerminalStatus } from "@/lib/types/terminal";

const STATUS_META: Record<TerminalStatus, { label: string; color: string }> = {
  online: { label: "Online", color: "bg-ok" },
  idle: { label: "Idle 24h+", color: "bg-warn" },
  offline: { label: "Offline 7d+", color: "bg-bad" },
  in_stock: { label: "In stock", color: "bg-text-muted" },
  faulty: { label: "Faulty", color: "bg-accent-2" },
};

const STATUS_ORDER: TerminalStatus[] = [
  "online",
  "idle",
  "offline",
  "in_stock",
  "faulty",
];

export function FleetHealthPanel() {
  const { data: terminals, loading } = useTerminals();

  if (loading) {
    return <Card className="p-5 text-sm text-text-muted">Loading fleet health…</Card>;
  }

  const total = terminals.length || 1;
  const counts = terminals.reduce<Record<string, number>>((acc, terminal) => {
    acc[terminal.status] = (acc[terminal.status] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <Card className="p-5">
      <p className="font-display text-sm font-semibold text-text">
        Terminal fleet health
      </p>
      <p className="mt-1 text-xs text-text-muted">
        {terminals.length.toLocaleString()} terminals across the network
      </p>
      <div className="mt-4 flex flex-col gap-3">
        {STATUS_ORDER.map((status) => {
          const count = counts[status] ?? 0;
          const pct = Math.round((count / total) * 100);
          const meta = STATUS_META[status];

          return (
            <div key={status}>
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-text">{meta.label}</span>
                <span className="font-mono text-text-muted">
                  {count} · {pct}%
                </span>
              </div>
              <div className="mt-1 h-1.5 w-full rounded-full bg-surface">
                <div
                  className={["h-1.5 rounded-full", meta.color].join(" ")}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
