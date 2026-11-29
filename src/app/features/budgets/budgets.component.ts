import { Component, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';
import { Budget, BudgetRequest, Category } from '../../core/models';
import { BudgetService } from '../../core/services/budget.service';
import { CategoryService } from '../../core/services/category.service';
import { NotificationService } from '../../core/services/notification.service';
import { monthInputToFirstDay, toMonthInput } from '../../shared/utils/date.util';

@Component({ selector: 'app-budgets', standalone: false, templateUrl: './budgets.component.html' })
export class BudgetsComponent implements OnInit {
  month = toMonthInput();
  budgets: Budget[] = [];
  categories: Category[] = [];
  loading = false;
  saving = false;
  showForm = false;

  constructor(private svc: BudgetService, private catSvc: CategoryService, private notify: NotificationService) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    if (!this.month) { return; }
    this.loading = true;
    forkJoin({ budgets: this.svc.getAll(monthInputToFirstDay(this.month)), categories: this.catSvc.getAll() }).subscribe({
      next: ({ budgets, categories }) => { this.budgets = budgets; this.categories = categories; this.loading = false; },
      error: () => (this.loading = false)
    });
  }

  actual(b: Budget): number { return b.actualExpense ?? 0; }
  remaining(b: Budget): number { return b.remainingBudget ?? b.budgetAmount - this.actual(b); }
  percent(b: Budget): number { return b.utilizationPercent ?? (b.budgetAmount ? (this.actual(b) / b.budgetAmount) * 100 : 0); }

  save(req: BudgetRequest): void {
    this.saving = true;
    this.svc.create(req).subscribe({
      next: () => { this.notify.success('Budget created.'); this.saving = false; this.showForm = false; this.load(); },
      error: () => (this.saving = false)
    });
  }
}
