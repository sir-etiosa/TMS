import { listHandler, withAuth } from "@/lib/api/handlers";
import { merchantsRepo } from "@/lib/data/repositories/merchants";

export const GET = withAuth(listHandler(merchantsRepo.list));
