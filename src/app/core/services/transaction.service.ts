import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Transaction, TransactionFilter, TransactionRequest } from '../models';

@Injectable({ providedIn: 'root' })
export class TransactionService {
  constructor(private api: ApiService) {}
  getAll(filter: TransactionFilter = {}) { return this.api.getList<Transaction>('transactions', { ...filter }); }
  create(req: TransactionRequest) { return this.api.post<Transaction>('transactions', req); }
  update(id: number, req: TransactionRequest) { return this.api.put<Transaction>(`transactions/${id}`, req); }
  delete(id: number) { return this.api.delete(`transactions/${id}`); }
}
