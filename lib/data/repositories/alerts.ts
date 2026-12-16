import { createCollectionRepo } from "../collection-repo";
import type { AlertSummary } from "@/lib/types/alert";

export const alertsRepo = createCollectionRepo<AlertSummary>("alerts.json");
