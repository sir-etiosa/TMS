import { useApiList } from "@/lib/hooks/useApiList";
import type { LedgerEntry } from "@/lib/types/ledger";

export function useReconciliation() {
  return useApiList<LedgerEntry>("/api/reconciliation");
}
