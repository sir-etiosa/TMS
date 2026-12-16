import { useApiList } from "@/lib/hooks/useApiList";
import type { Transaction } from "@/lib/types/transaction";

export function useTransactions() {
  return useApiList<Transaction>("/api/transactions");
}
