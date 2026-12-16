import { createCollectionRepo } from "../collection-repo";
import type { Payout } from "@/lib/types/payout";

export const payoutsRepo = createCollectionRepo<Payout>("payouts.json");
