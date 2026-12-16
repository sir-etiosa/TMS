import { listHandler, withAuth } from "@/lib/api/handlers";
import { agentsRepo } from "@/lib/data/repositories/agents";

export const GET = withAuth(listHandler(agentsRepo.list));
