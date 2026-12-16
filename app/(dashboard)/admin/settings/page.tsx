import { PageHeader } from "@/components/ui/PageHeader";
import { SettingsPanels } from "@/components/admin/SettingsPanels";
import { RolePermissionsTable } from "@/components/admin/RolePermissionsTable";

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Settings"
        description="Organization profile, notifications, and API access."
      />
      <SettingsPanels />
      <RolePermissionsTable />
    </div>
  );
}
