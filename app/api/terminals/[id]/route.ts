import { updateHandler, withAuth } from "@/lib/api/handlers";
import { terminalsRepo } from "@/lib/data/repositories/terminals";

export const PATCH = withAuth(updateHandler(terminalsRepo.update));
