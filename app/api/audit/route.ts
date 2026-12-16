import { listHandler, withAuth } from "@/lib/api/handlers";
import { auditRepo } from "@/lib/data/repositories/audit";

export const GET = withAuth(listHandler(auditRepo.list));
