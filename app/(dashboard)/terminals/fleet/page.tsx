import { PageHeader } from "@/components/ui/PageHeader";
import { TerminalFleetTable } from "@/components/terminals/TerminalFleetTable";

export default function TerminalFleetPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Terminal Fleet"
        description="Every deployed device by its last heartbeat to the TMS."
      />
      <TerminalFleetTable />
    </div>
  );
}
