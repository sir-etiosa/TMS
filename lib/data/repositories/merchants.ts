import { createCollectionRepo } from "../collection-repo";
import type { Merchant } from "@/lib/types/merchant";

export const merchantsRepo = createCollectionRepo<Merchant>("merchants.json");
