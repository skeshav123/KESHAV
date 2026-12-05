export interface CreditTransactionsType {
  id?: string;
  transactionType?: string;
  amountCredits?: number;
  balanceAfter?: number;
  amountPaidInr?: number;
  description?: string;
  status?: string;
  timestamp?: Date;
}
