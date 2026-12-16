import { listHandler, createHandler, withAuth } from "@/lib/api/handlers";
import { terminalsRepo } from "@/lib/data/repositories/terminals";

export const GET = withAuth(listHandler(terminalsRepo.list));
export const POST = withAuth(createHandler(terminalsRepo.create));
