import { PageHeader } from "@/components/ui/PageHeader";
import { AuditTable } from "@/components/admin/AuditTable";

export default function AuditPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Audit Trail"
        description="A record of administrative actions taken in this dashboard."
      />
      <AuditTable />
    </div>
  );
}
