import { listHandler, withAuth } from "@/lib/api/handlers";
import { disputesRepo } from "@/lib/data/repositories/disputes";

export const GET = withAuth(listHandler(disputesRepo.list));
