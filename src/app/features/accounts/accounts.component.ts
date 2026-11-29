import { Component, OnInit } from '@angular/core';
import { Account, AccountRequest } from '../../core/models';
import { AccountService } from '../../core/services/account.service';
import { NotificationService } from '../../core/services/notification.service';

@Component({ selector: 'app-accounts', standalone: false, templateUrl: './accounts.component.html' })
export class AccountsComponent implements OnInit {
  accounts: Account[] = [];
  loading = false;
  saving = false;
  showForm = false;
  editing: Account | null = null;
  deactivating: Account | null = null;

  constructor(private svc: AccountService, private notify: NotificationService) {}

  ngOnInit(): void { this.load(); }

  get totalBalance(): number {
    return this.accounts.filter(a => a.isActive).reduce((s, a) => s + (a.currentBalance ?? 0), 0);
  }

  get activeCount(): number { return this.accounts.filter(a => a.isActive).length; }

  load(): void {
    this.loading = true;
    this.svc.getAll().subscribe({
      next: list => { this.accounts = list; this.loading = false; },
      error: () => (this.loading = false)
    });
  }

  openForm(account: Account | null = null): void { this.editing = account; this.showForm = true; }
  closeForm(): void { this.showForm = false; this.editing = null; }

  save(req: AccountRequest): void {
    this.saving = true;
    const call = this.editing ? this.svc.update(this.editing.accountId, req) : this.svc.create(req);
    call.subscribe({
      next: () => {
        this.notify.success(this.editing ? 'Account updated.' : 'Account created.');
        this.saving = false; this.closeForm(); this.load();
      },
      error: () => (this.saving = false)
    });
  }

  confirmDeactivate(): void {
    if (!this.deactivating) { return; }
    this.saving = true;
    this.svc.deactivate(this.deactivating.accountId).subscribe({
      next: () => { this.notify.success('Account deactivated.'); this.saving = false; this.deactivating = null; this.load(); },
      error: () => (this.saving = false)
    });
  }
}
