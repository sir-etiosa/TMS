import { createCollectionRepo } from "../collection-repo";
import type { LedgerEntry } from "@/lib/types/ledger";

export const ledgerRepo = createCollectionRepo<LedgerEntry>("ledger.json");
