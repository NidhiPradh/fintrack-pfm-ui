import { Component, EventEmitter, Input, OnDestroy, Output, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { Account, Category, FREQUENCIES, RecurringRequest, TransactionType } from '../../core/models';
import { toDateString } from '../../shared/utils/date.util';

@Component({ selector: 'app-recurring-form', standalone: false, templateUrl: './recurring-form.component.html' })
export class RecurringFormComponent implements OnDestroy {
  private readonly fb = inject(FormBuilder);
  @Input() accounts: Account[] = [];
  @Input() categories: Category[] = [];
  @Input() saving = false;
  @Output() save = new EventEmitter<RecurringRequest>();
  @Output() cancel = new EventEmitter<void>();

  readonly frequencies = FREQUENCIES;
  form = this.fb.nonNullable.group({
    transactionType: ['Expense' as TransactionType, Validators.required],
    accountId: [null as number | null, Validators.required],
    categoryId: [null as number | null, Validators.required],
    amount: [null as number | null, [Validators.required, Validators.min(0.01)]],
    frequency: ['Monthly' as RecurringRequest['frequency'], Validators.required],
    nextDueDate: [toDateString(), Validators.required]
  });
  private sub = this.form.controls.transactionType.valueChanges.subscribe(() => this.form.controls.categoryId.reset(null));

  
  ngOnDestroy(): void { this.sub.unsubscribe(); }

  get activeAccounts(): Account[] { return this.accounts.filter(a => a.isActive); }
  get availableCategories(): Category[] {
    return this.categories.filter(c => c.isActive && c.categoryType === this.form.controls.transactionType.value);
  }

  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const v = this.form.getRawValue();
    this.save.emit({ ...v, accountId: Number(v.accountId), categoryId: Number(v.categoryId), amount: Number(v.amount) });
  }
}
