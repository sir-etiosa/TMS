import { useApiList } from "@/lib/hooks/useApiList";
import type { Role } from "@/lib/types/role";

export function useRoles() {
  return useApiList<Role>("/api/roles");
}
