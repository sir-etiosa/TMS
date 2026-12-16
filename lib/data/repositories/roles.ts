import { createCollectionRepo } from "../collection-repo";
import type { Role } from "@/lib/types/role";

export const rolesRepo = createCollectionRepo<Role>("roles.json");
