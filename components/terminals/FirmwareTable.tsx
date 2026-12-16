"use client";

import { useMemo } from "react";
import { useTerminals } from "@/lib/api-client/terminals";
import { ApiTablePage } from "@/components/patterns/ApiTablePage";
import { TableCaption } from "@/components/patterns/TableCaption";
import type { Column } from "@/components/ui/Table";

interface FirmwareRow {
  version: string;
  count: number;
  pct: number;
}

export function FirmwareTable() {
  const { data, loading } = useTerminals();

  const rows = useMemo<FirmwareRow[]>(() => {
    const total = data.length || 1;
    const counts = new Map<string, number>();

    for (const terminal of data) {
      counts.set(
        terminal.firmwareVersion,
        (counts.get(terminal.firmwareVersion) ?? 0) + 1,
      );
    }

    return Array.from(counts.entries())
      .map(([version, count]) => ({
        version,
        count,
        pct: Math.round((count / total) * 100),
      }))
      .sort((a, b) => b.count - a.count);
  }, [data]);

  const columns: Column<FirmwareRow>[] = [
    { header: "Version", cell: (r) => r.version, className: "font-mono" },
    { header: "Terminals", cell: (r) => r.count.toLocaleString() },
    { header: "Share of fleet", cell: (r) => `${r.pct}%` },
  ];

  return (
    <ApiTablePage
      rows={rows}
      loading={loading}
      columns={columns}
      rowKey={(r) => r.version}
      emptyTitle="No firmware data"
      emptyDescription="Firmware versions reported by the fleet will show up here."
      caption={
        <TableCaption
          title="Firmware & updates"
          description="Versions currently reported by the fleet."
        />
      }
    />
  );
}
