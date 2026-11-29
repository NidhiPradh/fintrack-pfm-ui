import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { Account, Category, Transaction, TransactionFilter, TransactionRequest } from '../../core/models';
import { AccountService } from '../../core/services/account.service';
import { CategoryService } from '../../core/services/category.service';
import { NotificationService } from '../../core/services/notification.service';
import { TransactionService } from '../../core/services/transaction.service';

@Component({ selector: 'app-transactions', standalone: false, templateUrl: './transactions.component.html' })
export class TransactionsComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  transactions: Transaction[] = [];
  accounts: Account[] = [];
  categories: Category[] = [];
  loading = false;
  saving = false;
  showForm = false;
  editing: Transaction | null = null;
  deleting: Transaction | null = null;

  filterForm = this.fb.group({
    fromDate: [''], toDate: [''],
    accountId: [null as number | null], categoryId: [null as number | null], transactionType: ['']
  });

  constructor(private txSvc: TransactionService, private accSvc: AccountService,
              private catSvc: CategoryService, private notify: NotificationService) {}

  ngOnInit(): void {
    forkJoin({ accounts: this.accSvc.getAll(), categories: this.catSvc.getAll() })
      .subscribe(({ accounts, categories }) => { this.accounts = accounts; this.categories = categories; });
    this.load();
  }

  get totals() {
    const income = this.transactions.filter(t => t.transactionType === 'Income').reduce((s, t) => s + t.amount, 0);
    const expense = this.transactions.filter(t => t.transactionType === 'Expense').reduce((s, t) => s + t.amount, 0);
    return { income, expense, net: income - expense };
  }

  load(): void {
    this.loading = true;
    this.txSvc.getAll(this.filterForm.getRawValue() as TransactionFilter).subscribe({
      next: list => { this.transactions = list; this.loading = false; },
      error: () => (this.loading = false)
    });
  }

  resetFilters(): void { this.filterForm.reset({ fromDate: '', toDate: '', accountId: null, categoryId: null, transactionType: '' }); this.load(); }

  openForm(t: Transaction | null = null): void { this.editing = t; this.showForm = true; }
  closeForm(): void { this.showForm = false; this.editing = null; }

  save(req: TransactionRequest): void {
    this.saving = true;
    const call = this.editing ? this.txSvc.update(this.editing.transactionId, req) : this.txSvc.create(req);
    call.subscribe({
      next: () => { this.notify.success(this.editing ? 'Transaction updated.' : 'Transaction added.'); this.saving = false; this.closeForm(); this.load(); },
      error: () => (this.saving = false)
    });
  }

  confirmDelete(): void {
    if (!this.deleting) { return; }
    this.saving = true;
    this.txSvc.delete(this.deleting.transactionId).subscribe({
      next: () => { this.notify.success('Transaction deleted.'); this.saving = false; this.deleting = null; this.load(); },
      error: () => (this.saving = false)
    });
  }

  trackById(_: number, t: Transaction): number { return t.transactionId; }
}
