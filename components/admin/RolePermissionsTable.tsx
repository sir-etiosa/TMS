"use client";

import { useRoles } from "@/lib/api-client/roles";
import { Card } from "@/components/ui/Card";
import { Table, type Column } from "@/components/ui/Table";
import type { Role } from "@/lib/types/role";

const columns: Column<Role>[] = [
  { header: "Role", cell: (role) => role.label },
  {
    header: "Permissions",
    cell: (role) => role.permissions.join(", "),
    className: "font-mono text-xs",
  },
];

export function RolePermissionsTable() {
  const { data: roles, loading } = useRoles();

  if (loading) {
    return <Card className="p-5 text-sm text-text-muted">Loading roles…</Card>;
  }

  return (
    <Card>
      <div className="p-5 pb-0">
        <p className="font-display text-sm font-semibold text-text">
          Roles &amp; permissions
        </p>
      </div>
      <Table rows={roles} columns={columns} rowKey={(role) => role.id} />
    </Card>
  );
}
