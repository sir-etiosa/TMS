import { useApiList } from "@/lib/hooks/useApiList";
import type { AuditLogEntry } from "@/lib/types/audit";

export function useAudit() {
  return useApiList<AuditLogEntry>("/api/audit");
}
