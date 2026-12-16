import { Pill } from "@/components/ui/Pill";
import type { TransactionStatus } from "@/lib/types/transaction";

const SEVERITY: Record<TransactionStatus, "ok" | "warn" | "bad"> = {
  approved: "ok",
  declined: "bad",
  pending: "warn",
};

export function TransactionStatusPill({
  status,
}: {
  status: TransactionStatus;
}) {
  return <Pill severity={SEVERITY[status]}>{status}</Pill>;
}
