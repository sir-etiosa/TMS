import { useApiList } from "@/lib/hooks/useApiList";
import type { Merchant } from "@/lib/types/merchant";

export function useMerchants() {
  return useApiList<Merchant>("/api/merchants");
}
