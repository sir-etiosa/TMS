import { useApiList } from "@/lib/hooks/useApiList";
import type { Dispute } from "@/lib/types/dispute";

export function useDisputes() {
  return useApiList<Dispute>("/api/disputes");
}
