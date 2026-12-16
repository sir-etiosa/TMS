import { createCollectionRepo } from "../collection-repo";
import type { Agent } from "@/lib/types/agent";

export const agentsRepo = createCollectionRepo<Agent>("agents.json");
