import { listHandler, withAuth } from "@/lib/api/handlers";
import { payoutsRepo } from "@/lib/data/repositories/payouts";

export const GET = withAuth(listHandler(payoutsRepo.list));
