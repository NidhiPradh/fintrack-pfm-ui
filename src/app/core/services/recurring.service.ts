import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { RecurringRequest, RecurringTransaction } from '../models';

@Injectable({ providedIn: 'root' })
export class RecurringService {
  constructor(private api: ApiService) {}
  getAll() { return this.api.getList<RecurringTransaction>('recurring-transactions'); }
  create(req: RecurringRequest) { return this.api.post<RecurringTransaction>('recurring-transactions', req); }
}
