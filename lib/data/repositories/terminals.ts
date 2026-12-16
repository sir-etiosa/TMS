import { createCollectionRepo } from "../collection-repo";
import type { Terminal } from "@/lib/types/terminal";

export const terminalsRepo = createCollectionRepo<Terminal>("terminals.json");
