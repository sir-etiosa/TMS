import { createCollectionRepo } from "../collection-repo";
import type { Dispute } from "@/lib/types/dispute";

export const disputesRepo = createCollectionRepo<Dispute>("disputes.json");
