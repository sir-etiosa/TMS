import { Card } from "./Card";

interface StatCardProps {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "up" | "down";
  note?: string;
}

export function StatCard(props: StatCardProps) {
  const { label, value, delta, deltaTone = "up", note } = props;

  return (
    <Card className="p-4">
      <p className="text-xs text-text-muted">{label}</p>
      <p className="mt-1.5 font-mono text-xl font-semibold text-text">
        {value}
      </p>
      {(delta || note) && (
        <p className="mt-1 text-xs">
          {delta && (
            <span className={deltaTone === "up" ? "text-ok" : "text-bad"}>
              {deltaTone === "up" ? "↑" : "↓"} {delta}
            </span>
          )}
          {note && <span className="text-text-muted"> {note}</span>}
        </p>
      )}
    </Card>
  );
}
