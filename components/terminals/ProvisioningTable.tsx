"use client";

import { useMemo } from "react";
import { useTerminals } from "@/lib/api-client/terminals";
import { ApiTablePage } from "@/components/patterns/ApiTablePage";
import { TableCaption } from "@/components/patterns/TableCaption";
import { timeAgo } from "@/lib/format/time-ago";
import type { Column } from "@/components/ui/Table";
import type { Terminal } from "@/lib/types/terminal";

const columns: Column<Terminal>[] = [
  { header: "Serial", cell: (t) => t.serial, className: "font-mono" },
  { header: "Model", cell: (t) => t.model },
  { header: "Bank prefix", cell: (t) => t.bankPrefix, className: "font-mono" },
  { header: "Key rotated", cell: (t) => timeAgo(t.keyRotatedAt) },
];

export function ProvisioningTable() {
  const { data, loading } = useTerminals();
  const pending = useMemo(
    () => data.filter((t) => t.status === "in_stock"),
    [data],
  );

  return (
    <ApiTablePage
      rows={pending}
      loading={loading}
      columns={columns}
      rowKey={(t) => t.id}
      emptyTitle="Nothing pending dispatch"
      emptyDescription="Terminals waiting on key provisioning will show up here."
      caption={
        <TableCaption
          title="Pending dispatch"
          description={`${pending.length} terminals provisioned but not yet activated.`}
        />
      }
    />
  );
}
