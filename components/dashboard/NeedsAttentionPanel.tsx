"use client";

import { useAlerts } from "@/lib/api-client/alerts";
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";

export function NeedsAttentionPanel() {
  const { data: alerts, loading } = useAlerts();

  if (loading) {
    return <Card className="p-5 text-sm text-text-muted">Loading alerts…</Card>;
  }

  return (
    <Card className="p-5">
      <p className="font-display text-sm font-semibold text-text">
        Needs you right now
      </p>
      <div className="mt-4 flex flex-col gap-3">
        {alerts.map((alert) => (
          <div key={alert.id} className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-text">{alert.title}</p>
              <p className="text-xs text-text-muted">{alert.sub}</p>
            </div>
            <Pill severity={alert.severity}>{alert.count}</Pill>
          </div>
        ))}
      </div>
    </Card>
  );
}
