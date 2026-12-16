"use client";

import { useMemo } from "react";
import { useMerchants } from "@/lib/api-client/merchants";
import { ApiTablePage } from "@/components/patterns/ApiTablePage";
import { TableCaption } from "@/components/patterns/TableCaption";
import { Pill } from "@/components/ui/Pill";
import type { Column } from "@/components/ui/Table";
import type { Merchant, KycStatus } from "@/lib/types/merchant";

const KYC_SEVERITY: Record<KycStatus, "ok" | "warn" | "bad"> = {
  verified: "ok",
  pending: "warn",
  rejected: "bad",
};

const columns: Column<Merchant>[] = [
  { header: "Merchant", cell: (m) => m.name },
  { header: "Location", cell: (m) => `${m.city}, ${m.state}` },
  {
    header: "KYC status",
    cell: (m) => <Pill severity={KYC_SEVERITY[m.kycStatus]}>{m.kycStatus}</Pill>,
  },
];

export function KycTable() {
  const { data, loading } = useMerchants();
  const pending = useMemo(
    () => data.filter((m) => m.kycStatus !== "verified"),
    [data],
  );

  return (
    <ApiTablePage
      rows={pending}
      loading={loading}
      columns={columns}
      rowKey={(m) => m.id}
      emptyTitle="Everyone is verified"
      emptyDescription="Merchants pending or failing KYC verification will show up here."
      caption={
        <TableCaption
          title="Needs verification"
          description={`${pending.length} merchants pending or rejected.`}
        />
      }
    />
  );
}
