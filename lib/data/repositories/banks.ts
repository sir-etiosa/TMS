import { createCollectionRepo } from "../collection-repo";
import type { Bank } from "@/lib/types/bank";

export const banksRepo = createCollectionRepo<Bank>("banks.json");
