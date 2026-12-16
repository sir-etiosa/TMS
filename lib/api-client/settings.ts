import { useApiObject } from "@/lib/hooks/useApiObject";
import type { OrgSettings } from "@/lib/types/settings";

export function useSettings() {
  return useApiObject<OrgSettings>("/api/settings");
}
