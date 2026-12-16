import { Pill } from "@/components/ui/Pill";
import type { TerminalStatus } from "@/lib/types/terminal";

const SEVERITY: Record<TerminalStatus, "ok" | "warn" | "bad" | "neutral"> = {
  online: "ok",
  idle: "warn",
  offline: "bad",
  in_stock: "neutral",
  faulty: "bad",
};

const LABEL: Record<TerminalStatus, string> = {
  online: "Online",
  idle: "Idle",
  offline: "Offline",
  in_stock: "In stock",
  faulty: "Faulty",
};

export function TerminalStatusPill({ status }: { status: TerminalStatus }) {
  return <Pill severity={SEVERITY[status]}>{LABEL[status]}</Pill>;
}
