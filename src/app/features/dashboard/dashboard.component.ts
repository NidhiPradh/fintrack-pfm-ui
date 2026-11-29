import { Component, OnInit } from '@angular/core';
import { DashboardSummary } from '../../core/models';
import { DashboardService } from '../../core/services/dashboard.service';
import { monthInputToFirstDay, toMonthInput } from '../../shared/utils/date.util';

@Component({ selector: 'app-dashboard', standalone: false, templateUrl: './dashboard.component.html' })
export class DashboardComponent implements OnInit {
  month = toMonthInput();
  data: DashboardSummary | null = null;
  loading = false;

  constructor(private svc: DashboardService) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    if (!this.month) { return; }
    this.loading = true;
    this.svc.getSummary(monthInputToFirstDay(this.month)).subscribe({
      next: d => { this.data = d; this.loading = false; },
      error: () => (this.loading = false)
    });
  }

  get maxCategory(): number { return Math.max(1, ...(this.data?.categoryExpenses ?? []).map(c => c.totalAmount)); }
  goalPercent(current: number, target: number): number { return target ? (current / target) * 100 : 0; }
  budgetPercent(b: { utilizationPercent?: number; actualExpense?: number; budgetAmount: number }): number {
    return b.utilizationPercent ?? (b.budgetAmount ? ((b.actualExpense ?? 0) / b.budgetAmount) * 100 : 0);
  }
}
