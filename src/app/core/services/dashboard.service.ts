import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ApiService } from './api.service';
import { DashboardSummary } from '../models';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  constructor(private api: ApiService) {}

  /** @param month yyyy-MM-01 (optional; API defaults to current month) */
  getSummary(month?: string): Observable<DashboardSummary> {
    return this.api.get<any>('dashboard', { month }).pipe(map(r => ({
      totalBalance: r?.totalBalance ?? 0,
      monthlyIncome: r?.monthlyIncome ?? 0,
      monthlyExpenses: r?.monthlyExpenses ?? 0,
      monthlySavings: r?.monthlySavings ?? ((r?.monthlyIncome ?? 0) - (r?.monthlyExpenses ?? 0)),
      savingsRate: r?.savingsRate ?? 0,
      recentTransactions: r?.recentTransactions ?? [],
      categoryExpenses: r?.categoryExpenses ?? r?.categoryWiseExpenses ?? r?.expenseBreakdown ?? [],
      budgetUtilization: r?.budgetUtilization ?? r?.budgets ?? [],
      activeSavingsGoals: r?.activeSavingsGoals ?? r?.savingsGoals ?? []
    })));
  }
}
