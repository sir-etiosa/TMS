import { PageHeader } from "@/components/ui/PageHeader";
import { InventoryTable } from "@/components/terminals/InventoryTable";

export default function InventoryPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Inventory & Dispatch"
        description="Stock on hand, grouped by terminal model."
      />
      <InventoryTable />
    </div>
  );
}
