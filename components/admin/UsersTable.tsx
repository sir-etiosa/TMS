"use client";

import { useUsers } from "@/lib/api-client/users";
import { ApiTablePage } from "@/components/patterns/ApiTablePage";
import { TableCaption } from "@/components/patterns/TableCaption";
import { Pill } from "@/components/ui/Pill";
import { timeAgo } from "@/lib/format/time-ago";
import type { Column } from "@/components/ui/Table";
import type { PublicUser } from "@/lib/types/user";

const columns: Column<PublicUser>[] = [
  { header: "Name", cell: (u) => u.name },
  { header: "Email", cell: (u) => u.email },
  { header: "Role", cell: (u) => u.role, className: "font-mono" },
  {
    header: "Status",
    cell: (u) => (
      <Pill severity={u.status === "active" ? "ok" : "bad"}>{u.status}</Pill>
    ),
  },
  {
    header: "Last login",
    cell: (u) => (u.lastLoginAt ? timeAgo(u.lastLoginAt) : "Never"),
  },
];

export function UsersTable() {
  const { data, loading } = useUsers();

  return (
    <ApiTablePage
      rows={data}
      loading={loading}
      columns={columns}
      rowKey={(u) => u.id}
      emptyTitle="No users yet"
      emptyDescription="Team members with access to this dashboard will show up here."
      caption={
        <TableCaption
          title="Users"
          description={`${data.length} accounts with dashboard access.`}
        />
      }
    />
  );
}
