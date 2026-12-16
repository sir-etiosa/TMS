export type PayoutStatus = "pending" | "paid" | "failed";

export interface Payout {
  id: string;
  merchantId: string;
  amount: number;
  status: PayoutStatus;
  date: string;
  isInstant: boolean;
}
