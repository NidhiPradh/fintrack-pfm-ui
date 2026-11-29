import { Component, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';
import { Account, Category, RecurringRequest, RecurringTransaction } from '../../core/models';
import { AccountService } from '../../core/services/account.service';
import { CategoryService } from '../../core/services/category.service';
import { NotificationService } from '../../core/services/notification.service';
import { RecurringService } from '../../core/services/recurring.service';

@Component({ selector: 'app-recurring', standalone: false, templateUrl: './recurring.component.html' })
export class RecurringComponent implements OnInit {
  items: RecurringTransaction[] = [];
  accounts: Account[] = [];
  categories: Category[] = [];
  loading = false;
  saving = false;
  showForm = false;

  constructor(private svc: RecurringService, private accSvc: AccountService, private catSvc: CategoryService,
              private notify: NotificationService) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    forkJoin({ items: this.svc.getAll(), accounts: this.accSvc.getAll(), categories: this.catSvc.getAll() }).subscribe({
      next: r => { this.items = r.items; this.accounts = r.accounts; this.categories = r.categories; this.loading = false; },
      error: () => (this.loading = false)
    });
  }

  save(req: RecurringRequest): void {
    this.saving = true;
    this.svc.create(req).subscribe({
      next: () => { this.notify.success('Recurring schedule created.'); this.saving = false; this.showForm = false; this.load(); },
      error: () => (this.saving = false)
    });
  }
}
