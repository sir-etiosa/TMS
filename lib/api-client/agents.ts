import { useApiList } from "@/lib/hooks/useApiList";
import type { Agent } from "@/lib/types/agent";

export function useAgents() {
  return useApiList<Agent>("/api/agents");
}
