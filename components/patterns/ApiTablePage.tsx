"use client";

import type { ReactNode } from "react";
import { Card } from "@/components/ui/Card";
import { Table, type Column } from "@/components/ui/Table";
import { EmptyState } from "@/components/ui/EmptyState";

interface ApiTablePageProps<T> {
  rows: T[];
  loading: boolean;
  columns: Column<T>[];
  rowKey: (row: T) => string;
  emptyTitle: string;
  emptyDescription: string;
  caption?: ReactNode;
}

export function ApiTablePage<T>(props: ApiTablePageProps<T>) {
  const { rows, loading, columns, rowKey, emptyTitle, emptyDescription, caption } =
    props;

  if (loading) {
    return <Card className="p-5 text-sm text-text-muted">Loading…</Card>;
  }

  if (rows.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <Card>
      {caption && <div className="p-5 pb-0">{caption}</div>}
      <Table rows={rows} columns={columns} rowKey={rowKey} />
    </Card>
  );
}
