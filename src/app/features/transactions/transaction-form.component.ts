import { Component, EventEmitter, Input, OnChanges, OnDestroy, Output, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { Account, Category, Transaction, TransactionRequest, TransactionType } from '../../core/models';
import { toApiTimestamp, toLocalInput } from '../../shared/utils/date.util';

@Component({ selector: 'app-transaction-form', standalone: false, templateUrl: './transaction-form.component.html' })
export class TransactionFormComponent implements OnChanges, OnDestroy {
  private readonly fb = inject(FormBuilder);
  @Input() transaction: Transaction | null = null;
  @Input() accounts: Account[] = [];
  @Input() categories: Category[] = [];
  @Input() saving = false;
  @Output() save = new EventEmitter<TransactionRequest>();
  @Output() cancel = new EventEmitter<void>();

  form = this.fb.nonNullable.group({
    transactionType: ['Expense' as TransactionType, Validators.required],
    accountId: [null as number | null, Validators.required],
    categoryId: [null as number | null, Validators.required],
    amount: [null as number | null, [Validators.required, Validators.min(0.01)]],
    transactionDate: [toLocalInput(), Validators.required],
    description: ['']
  });

  private sub: Subscription;

  constructor() {
    // Category must match the transaction type: clear a stale selection when the type changes.
    this.sub = this.form.controls.transactionType.valueChanges.subscribe(() => this.form.controls.categoryId.reset(null));
  }

  ngOnChanges(): void {
    if (this.transaction) {
      const t = this.transaction;
      this.form.patchValue({ ...t, description: t.description ?? '', transactionDate: toLocalInput(t.transactionDate) }, { emitEvent: false });
    }
  }

  ngOnDestroy(): void { this.sub.unsubscribe(); }

  get activeAccounts(): Account[] { return this.accounts.filter(a => a.isActive || a.accountId === this.transaction?.accountId); }

  get availableCategories(): Category[] {
    const type = this.form.controls.transactionType.value;
    return this.categories.filter(c => c.categoryType === type && (c.isActive || c.categoryId === this.transaction?.categoryId));
  }

  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const v = this.form.getRawValue();
    this.save.emit({
      accountId: Number(v.accountId), categoryId: Number(v.categoryId), amount: Number(v.amount),
      transactionType: v.transactionType, description: v.description?.trim() || null,
      transactionDate: toApiTimestamp(v.transactionDate)
    });
  }
}
