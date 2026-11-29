import { CategoryType } from './category.model';

export type TransactionType = CategoryType;

export interface Transaction {
  transactionId: number;
  accountId: number;
  categoryId: number;
  amount: number;
  transactionType: TransactionType;
  description?: string | null;
  transactionDate: string;
  createdAt?: string;
  accountName?: string;
  categoryName?: string;
}

export interface TransactionRequest {
  accountId: number;
  categoryId: number;
  amount: number;
  transactionType: TransactionType;
  description?: string | null;
  transactionDate: string;
}

export interface TransactionFilter {
  fromDate?: string;
  toDate?: string;
  accountId?: number | null;
  categoryId?: number | null;
  transactionType?: TransactionType | '' | null;
}
