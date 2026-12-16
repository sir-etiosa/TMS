import { useApiList } from "@/lib/hooks/useApiList";
import type { Bank } from "@/lib/types/bank";

export function useBanks() {
  return useApiList<Bank>("/api/banks");
}
