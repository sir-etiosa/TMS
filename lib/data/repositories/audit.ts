import { createCollectionRepo } from "../collection-repo";
import type { AuditLogEntry } from "@/lib/types/audit";

export const auditRepo = createCollectionRepo<AuditLogEntry>("audit.json");
