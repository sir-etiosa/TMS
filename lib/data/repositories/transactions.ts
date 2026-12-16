import { createCollectionRepo } from "../collection-repo";
import type { Transaction } from "@/lib/types/transaction";

export const transactionsRepo =
  createCollectionRepo<Transaction>("transactions.json");
