"use client";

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
  { header: "Terminals", cell: (m) => m.terminalCount },
  {
    header: "KYC",
    cell: (m) => <Pill severity={KYC_SEVERITY[m.kycStatus]}>{m.kycStatus}</Pill>,
  },
];

export function MerchantsTable() {
  const { data, loading } = useMerchants();

  return (
    <ApiTablePage
      rows={data}
      loading={loading}
      columns={columns}
      rowKey={(m) => m.id}
      emptyTitle="No merchants onboarded"
      emptyDescription="Merchants accepting payments through the fleet will show up here."
      caption={
        <TableCaption
          title="Merchants"
          description={`${data.length} merchants on the network.`}
        />
      }
    />
  );
}
