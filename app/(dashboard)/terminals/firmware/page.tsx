import { PageHeader } from "@/components/ui/PageHeader";
import { FirmwareTable } from "@/components/terminals/FirmwareTable";

export default function FirmwarePage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Firmware & Updates"
        description="Firmware versions currently reported by the fleet."
      />
      <FirmwareTable />
    </div>
  );
}
