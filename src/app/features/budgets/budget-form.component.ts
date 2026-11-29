import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { BudgetRequest, Category } from '../../core/models';
import { monthInputToFirstDay, toMonthInput } from '../../shared/utils/date.util';

@Component({
  selector: 'app-budget-form',
  standalone: false,
  template: `
  <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
    <div class="mb-3">
      <label class="form-label">Expense category</label>
      <select class="form-select" formControlName="categoryId" [class.is-invalid]="form.controls.categoryId.invalid && form.controls.categoryId.touched">
        <option [ngValue]="null" disabled>Select category</option>
        <option *ngFor="let c of expenseCategories" [ngValue]="c.categoryId">{{ c.categoryName }}</option>
      </select>
      <app-field-error [control]="form.controls.categoryId" label="Category"></app-field-error>
    </div>
    <div class="row g-3 mb-4">
      <div class="col-6"><label class="form-label">Month</label><input type="month" class="form-control" formControlName="month"></div>
      <div class="col-6"><label class="form-label">Budget amount</label>
        <input type="number" step="0.01" class="form-control" formControlName="budgetAmount" [class.is-invalid]="form.controls.budgetAmount.invalid && form.controls.budgetAmount.touched">
        <app-field-error [control]="form.controls.budgetAmount" label="Budget amount"></app-field-error></div>
    </div>
    <div class="d-flex justify-content-end gap-2">
      <button type="button" class="btn btn-outline-secondary" (click)="cancel.emit()" [disabled]="saving">Cancel</button>
      <button type="submit" class="btn btn-primary" [disabled]="saving"><span *ngIf="saving" class="spinner-border spinner-border-sm me-1"></span>Create</button>
    </div>
  </form>`
})
export class BudgetFormComponent {
  private readonly fb = inject(FormBuilder);
  @Input() categories: Category[] = [];
  @Input() saving = false;
  @Input() set month(v: string) { this.form.patchValue({ month: v }); }
  @Output() save = new EventEmitter<BudgetRequest>();
  @Output() cancel = new EventEmitter<void>();

  form = this.fb.nonNullable.group({
    categoryId: [null as number | null, Validators.required],
    month: [toMonthInput(), Validators.required],
    budgetAmount: [null as number | null, [Validators.required, Validators.min(0.01)]]
  });

  

  get expenseCategories(): Category[] { return this.categories.filter(c => c.categoryType === 'Expense' && c.isActive); }

  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const v = this.form.getRawValue();
    this.save.emit({ categoryId: Number(v.categoryId), budgetMonth: monthInputToFirstDay(v.month), budgetAmount: Number(v.budgetAmount) });
  }
}
