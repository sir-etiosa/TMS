import { updateHandler, withAuth } from "@/lib/api/handlers";
import { disputesRepo } from "@/lib/data/repositories/disputes";

export const PATCH = withAuth(updateHandler(disputesRepo.update));
