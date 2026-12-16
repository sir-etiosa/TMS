"use client";

import { useMemo } from "react";
import { useTerminals } from "@/lib/api-client/terminals";
import { ApiTablePage } from "@/components/patterns/ApiTablePage";
import { TableCaption } from "@/components/patterns/TableCaption";
import type { Column } from "@/components/ui/Table";

interface InventoryRow {
  model: string;
  inStock: number;
}

export function InventoryTable() {
  const { data, loading } = useTerminals();

  const rows = useMemo<InventoryRow[]>(() => {
    const counts = new Map<string, number>();

    for (const terminal of data) {
      if (terminal.status !== "in_stock") continue;
      counts.set(terminal.model, (counts.get(terminal.model) ?? 0) + 1);
    }

    return Array.from(counts.entries())
      .map(([model, inStock]) => ({ model, inStock }))
      .sort((a, b) => b.inStock - a.inStock);
  }, [data]);

  const columns: Column<InventoryRow>[] = [
    { header: "Model", cell: (r) => r.model },
    { header: "In stock, not dispatched", cell: (r) => r.inStock },
  ];

  return (
    <ApiTablePage
      rows={rows}
      loading={loading}
      columns={columns}
      rowKey={(r) => r.model}
      emptyTitle="No stock on hand"
      emptyDescription="Undispatched inventory grouped by model will show up here."
      caption={
        <TableCaption
          title="Inventory & dispatch"
          description="Undispatched stock grouped by terminal model."
        />
      }
    />
  );
}
