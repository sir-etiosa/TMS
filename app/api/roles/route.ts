import { listHandler, withAuth } from "@/lib/api/handlers";
import { rolesRepo } from "@/lib/data/repositories/roles";

export const GET = withAuth(listHandler(rolesRepo.list));
