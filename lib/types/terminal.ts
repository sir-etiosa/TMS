export type TerminalStatus =
  | "online"
  | "idle"
  | "offline"
  | "in_stock"
  | "faulty";

export interface Terminal {
  id: string;
  tid: string;
  serial: string;
  model: string;
  merchantId: string;
  agentId: string;
  bankPrefix: string;
  city: string;
  state: string;
  status: TerminalStatus;
  lastHeartbeat: string;
  batteryPct: number;
  firmwareVersion: string;
  keyRotatedAt: string;
  openIssues: string[];
}
