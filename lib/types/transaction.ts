export type TransactionChannel = "card" | "transfer";
export type TransactionStatus = "approved" | "declined" | "pending";

export interface Transaction {
  id: string;
  terminalId: string;
  channel: TransactionChannel;
  amount: number;
  status: TransactionStatus;
  timestamp: string;
  responseMs: number;
  switchUsed: string;
  declineReason: string | null;
}
