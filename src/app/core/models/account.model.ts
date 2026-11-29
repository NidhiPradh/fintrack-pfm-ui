export type AccountType = 'Bank' | 'Cash' | 'Wallet';
export const ACCOUNT_TYPES: AccountType[] = ['Bank', 'Cash', 'Wallet'];

export interface Account {
  accountId: number;
  accountName: string;
  accountType: AccountType;
  openingBalance: number;
  currencyCode: string;
  isActive: boolean;
  createdAt?: string;
  /** Calculated by the API (opening + income - expense + transfers in - transfers out). */
  currentBalance?: number;
}

export interface AccountRequest {
  accountName: string;
  accountType: AccountType;
  openingBalance: number;
  currencyCode: string;
}
