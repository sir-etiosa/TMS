import { useApiList } from "@/lib/hooks/useApiList";
import type { PublicUser } from "@/lib/types/user";

export function useUsers() {
  return useApiList<PublicUser>("/api/users");
}
