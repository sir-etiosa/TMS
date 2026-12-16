export type KycStatus = "verified" | "pending" | "rejected";

export interface Merchant {
  id: string;
  name: string;
  city: string;
  state: string;
  bankId: string;
  terminalCount: number;
  kycStatus: KycStatus;
}
