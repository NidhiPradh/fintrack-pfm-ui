import { TransactionType } from './transaction.model';

export type Frequency = 'Weekly' | 'Monthly' | 'Yearly';
export const FREQUENCIES: Frequency[] = ['Weekly', 'Monthly', 'Yearly'];

export interface RecurringTransaction {
  recurringId: number;
  accountId: number;
  categoryId: number;
  amount: number;
  transactionType: TransactionType;
  frequency: Frequency;
  nextDueDate: string;
  isActive: boolean;
}

export interface RecurringRequest {
  accountId: number;
  categoryId: number;
  amount: number;
  transactionType: TransactionType;
  frequency: Frequency;
  nextDueDate: string;
}
