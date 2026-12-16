import { useApiList } from "@/lib/hooks/useApiList";
import type { Terminal } from "@/lib/types/terminal";

export function useTerminals() {
  return useApiList<Terminal>("/api/terminals");
}
