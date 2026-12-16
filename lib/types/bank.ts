export interface Bank {
  id: string;
  name: string;
  tidPrefixes: string[];
  terminalCount: number;
  txnCount: number;
  value: number;
  approvalRate: number;
}
