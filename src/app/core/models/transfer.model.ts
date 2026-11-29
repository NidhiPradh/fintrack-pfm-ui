export interface Transfer {
  transferId: number;
  fromAccountId: number;
  toAccountId: number;
  amount: number;
  transferDate: string;
  description?: string | null;
}

export interface TransferRequest {
  fromAccountId: number;
  toAccountId: number;
  amount: number;
  transferDate: string;
  description?: string | null;
}
