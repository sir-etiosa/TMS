export interface LedgerEntry {
  id: string;
  date: string;
  debit: number;
  credit: number;
  balanced: boolean;
  description: string;
}
