import { listHandler, withAuth } from "@/lib/api/handlers";
import { switchesRepo } from "@/lib/data/repositories/switches";

export const GET = withAuth(listHandler(switchesRepo.list));
