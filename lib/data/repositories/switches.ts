import { createCollectionRepo } from "../collection-repo";
import type { SwitchHealth } from "@/lib/types/switch";

export const switchesRepo = createCollectionRepo<SwitchHealth>("switches.json");
