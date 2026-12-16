import type { ReactNode } from "react";
import { PulseDot } from "./PulseDot";

type Severity = "ok" | "warn" | "bad" | "neutral";

interface PillProps {
  children: ReactNode;
  severity?: Severity;
}

const styles: Record<Severity, string> = {
  ok: "border-ok/35 text-ok",
  warn: "border-warn/35 text-warn",
  bad: "border-bad/35 text-bad",
  neutral: "border-accent/35 text-accent",
};

export function Pill({ children, severity = "neutral" }: PillProps) {
  const classes = [
    "col-start-1 row-start-1 inline-flex items-center gap-1.5",
    "rounded-full border bg-transparent px-2.5 py-0.5 text-xs font-semibold",
    styles[severity],
  ].join(" ");

  const isCritical = severity === "bad";

  return (
    <span className="relative inline-grid">
      {isCritical && (
        <span className="animate-pill-spike col-start-1 row-start-1 rounded-full bg-bad-strong" />
      )}
      <span className={classes}>
        <PulseDot severity={severity} />
        {children}
      </span>
    </span>
  );
}
