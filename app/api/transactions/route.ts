import { listHandler, withAuth } from "@/lib/api/handlers";
import { transactionsRepo } from "@/lib/data/repositories/transactions";

export const GET = withAuth(listHandler(transactionsRepo.list));
