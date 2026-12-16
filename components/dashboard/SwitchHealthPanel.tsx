"use client";

import { useSwitches } from "@/lib/api-client/switches";
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import type { SwitchState } from "@/lib/types/switch";

const STATE_SEVERITY: Record<SwitchState, "ok" | "warn" | "bad"> = {
  Healthy: "ok",
  Slow: "warn",
  Failing: "bad",
};

export function SwitchHealthPanel() {
  const { data: switches, loading } = useSwitches();

  if (loading) {
    return <Card className="p-5 text-sm text-text-muted">Loading switches…</Card>;
  }

  return (
    <Card className="p-5">
      <p className="font-display text-sm font-semibold text-text">
        Switch &amp; provider health
      </p>
      <div className="mt-4 flex flex-col gap-3">
        {switches.map((item) => (
          <div key={item.id} className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-text">{item.name}</p>
              <p className="font-mono text-xs text-text-muted">
                {item.avgResponseMs} ms · {item.uptimePct}% uptime
              </p>
            </div>
            <Pill severity={STATE_SEVERITY[item.state]}>{item.state}</Pill>
          </div>
        ))}
      </div>
    </Card>
  );
}
