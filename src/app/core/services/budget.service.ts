import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Budget, BudgetRequest } from '../models';

@Injectable({ providedIn: 'root' })
export class BudgetService {
  constructor(private api: ApiService) {}
  /** @param month first day of month, yyyy-MM-01 */
  getAll(month?: string) { return this.api.getList<Budget>('budgets', { month }); }
  create(req: BudgetRequest) { return this.api.post<Budget>('budgets', req); }
}
