import { Component, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';
import { Account, Transfer, TransferRequest } from '../../core/models';
import { AccountService } from '../../core/services/account.service';
import { NotificationService } from '../../core/services/notification.service';
import { TransferService } from '../../core/services/transfer.service';

@Component({ selector: 'app-transfers', standalone: false, templateUrl: './transfers.component.html' })
export class TransfersComponent implements OnInit {
  transfers: Transfer[] = [];
  accounts: Account[] = [];
  loading = false;
  saving = false;
  showForm = false;

  constructor(private svc: TransferService, private accSvc: AccountService, private notify: NotificationService) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    forkJoin({ transfers: this.svc.getAll(), accounts: this.accSvc.getAll() }).subscribe({
      next: ({ transfers, accounts }) => {
        this.transfers = [...transfers].sort((a, b) => b.transferDate.localeCompare(a.transferDate));
        this.accounts = accounts; this.loading = false;
      },
      error: () => (this.loading = false)
    });
  }

  save(req: TransferRequest): void {
    this.saving = true;
    this.svc.create(req).subscribe({
      next: () => { this.notify.success('Transfer completed.'); this.saving = false; this.showForm = false; this.load(); },
      error: () => (this.saving = false)
    });
  }
}
