import { useApiList } from "@/lib/hooks/useApiList";
import type { SwitchHealth } from "@/lib/types/switch";

export function useSwitches() {
  return useApiList<SwitchHealth>("/api/switches");
}
