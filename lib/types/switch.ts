export type SwitchState = "Healthy" | "Slow" | "Failing";

export interface SwitchHealth {
  id: string;
  name: string;
  uptimePct: number;
  avgResponseMs: number;
  state: SwitchState;
}
