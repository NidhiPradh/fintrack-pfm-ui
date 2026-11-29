import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ValidationErrors, Validators } from '@angular/forms';
import { Account, TransferRequest } from '../../core/models';
import { toApiTimestamp, toLocalInput } from '../../shared/utils/date.util';

const differentAccounts = (g: AbstractControl): ValidationErrors | null => {
  const from = g.get('fromAccountId')?.value, to = g.get('toAccountId')?.value;
  return from && to && from === to ? { sameAccount: true } : null;
};

@Component({ selector: 'app-transfer-form', standalone: false, templateUrl: './transfer-form.component.html' })
export class TransferFormComponent {
  private readonly fb = inject(FormBuilder);
  @Input() accounts: Account[] = [];
  @Input() saving = false;
  @Output() save = new EventEmitter<TransferRequest>();
  @Output() cancel = new EventEmitter<void>();

  form = this.fb.nonNullable.group({
    fromAccountId: [null as number | null, Validators.required],
    toAccountId: [null as number | null, Validators.required],
    amount: [null as number | null, [Validators.required, Validators.min(0.01)]],
    transferDate: [toLocalInput(), Validators.required],
    description: ['']
  }, { validators: differentAccounts });

  

  get active(): Account[] { return this.accounts.filter(a => a.isActive); }
  get from(): Account | undefined { return this.accounts.find(a => a.accountId === this.form.controls.fromAccountId.value); }
  get to(): Account | undefined { return this.accounts.find(a => a.accountId === this.form.controls.toAccountId.value); }
  get insufficient(): boolean {
    const amt = Number(this.form.controls.amount.value ?? 0);
    return !!this.from && this.from.currentBalance !== undefined && amt > this.from.currentBalance;
  }
  get currencyMismatch(): boolean { return !!this.from && !!this.to && this.from.currencyCode !== this.to.currencyCode; }

  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const v = this.form.getRawValue();
    this.save.emit({
      fromAccountId: Number(v.fromAccountId), toAccountId: Number(v.toAccountId), amount: Number(v.amount),
      transferDate: toApiTimestamp(v.transferDate), description: v.description?.trim() || null
    });
  }
}
