type Severity = "ok" | "warn" | "bad" | "neutral";

interface PulseDotProps {
  severity?: Severity;
}

const DOT_COLOR: Record<Severity, string> = {
  ok: "bg-ok",
  warn: "bg-warn",
  bad: "bg-bad",
  neutral: "bg-accent",
};

// Worse severity pulses faster — red should read as more urgent than green.
const PULSE_DURATION_MS: Record<Severity, number | null> = {
  ok: 1600,
  warn: 1000,
  bad: 600,
  neutral: null,
};

export function PulseDot({ severity = "neutral" }: PulseDotProps) {
  const duration = PULSE_DURATION_MS[severity];
  const color = DOT_COLOR[severity];

  return (
    <span className="relative inline-flex h-1.5 w-1.5">
      {duration !== null && (
        <span
          className={[
            "absolute inline-flex h-full w-full rounded-full opacity-75",
            "motion-safe:animate-ping",
            color,
          ].join(" ")}
          style={{ animationDuration: `${duration}ms` }}
        />
      )}
      <span className={["relative inline-flex h-1.5 w-1.5 rounded-full", color].join(" ")} />
    </span>
  );
}
