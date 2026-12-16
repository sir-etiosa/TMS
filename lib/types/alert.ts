export type AlertSeverity = "ok" | "warn" | "bad";

export interface AlertSummary {
  id: string;
  title: string;
  sub: string;
  count: string;
  severity: AlertSeverity;
}
