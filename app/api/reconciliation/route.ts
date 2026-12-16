import { listHandler, withAuth } from "@/lib/api/handlers";
import { ledgerRepo } from "@/lib/data/repositories/ledger";

export const GET = withAuth(listHandler(ledgerRepo.list));
