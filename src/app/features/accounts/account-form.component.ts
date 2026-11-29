import { Component, EventEmitter, Input, OnChanges, Output, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ACCOUNT_TYPES, Account, AccountRequest } from '../../core/models';

/** Presentational form: receives data via @Input, reports intent via @Output. */
@Component({ selector: 'app-account-form', standalone: false, templateUrl: './account-form.component.html' })
export class AccountFormComponent implements OnChanges {
  private readonly fb = inject(FormBuilder);
  @Input() account: Account | null = null;
  @Input() saving = false;
  @Output() save = new EventEmitter<AccountRequest>();
  @Output() cancel = new EventEmitter<void>();

  readonly types = ACCOUNT_TYPES;
  form = this.fb.nonNullable.group({
    accountName: ['', [Validators.required, Validators.maxLength(100)]],
    accountType: ['Bank' as Account['accountType'], Validators.required],
    openingBalance: [0, [Validators.required, Validators.min(0)]],
    currencyCode: ['INR', [Validators.required, Validators.minLength(3), Validators.maxLength(3)]]
  });

  

  ngOnChanges(): void {
    if (this.account) { this.form.patchValue(this.account); }
  }

  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const v = this.form.getRawValue();
    this.save.emit({ ...v, currencyCode: v.currencyCode.toUpperCase() });
  }
}
