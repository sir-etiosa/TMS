import { listHandler, withAuth } from "@/lib/api/handlers";
import { alertsRepo } from "@/lib/data/repositories/alerts";

export const GET = withAuth(listHandler(alertsRepo.list));
