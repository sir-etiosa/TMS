import { PageHeader } from "@/components/ui/PageHeader";
import { UsersTable } from "@/components/admin/UsersTable";
import { RolePermissionsTable } from "@/components/admin/RolePermissionsTable";

export default function UsersPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Users & Roles"
        description="Team members with access to this dashboard and what each role can do."
      />
      <UsersTable />
      <RolePermissionsTable />
    </div>
  );
}
