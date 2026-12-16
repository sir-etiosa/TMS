import { useApiList } from "@/lib/hooks/useApiList";
import type { AlertSummary } from "@/lib/types/alert";

export function useAlerts() {
  return useApiList<AlertSummary>("/api/alerts");
}
