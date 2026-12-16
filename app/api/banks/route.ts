import { listHandler, withAuth } from "@/lib/api/handlers";
import { banksRepo } from "@/lib/data/repositories/banks";

export const GET = withAuth(listHandler(banksRepo.list));
