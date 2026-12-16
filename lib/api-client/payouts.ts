import { useApiList } from "@/lib/hooks/useApiList";
import type { Payout } from "@/lib/types/payout";

export function usePayouts() {
  return useApiList<Payout>("/api/payouts");
}
