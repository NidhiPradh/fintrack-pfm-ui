import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { CategoryRequest, CategoryType } from '../../core/models';

@Component({
  selector: 'app-category-form',
  standalone: false,
  template: `
  <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
    <div class="mb-3">
      <label class="form-label">Name</label>
      <input class="form-control" formControlName="categoryName" placeholder="e.g. Groceries"
             [class.is-invalid]="form.controls.categoryName.invalid && form.controls.categoryName.touched">
      <app-field-error [control]="form.controls.categoryName" label="Name"></app-field-error>
    </div>
    <div class="mb-4">
      <label class="form-label">Type</label>
      <select class="form-select" formControlName="categoryType">
        <option value="Expense">Expense</option><option value="Income">Income</option>
      </select>
    </div>
    <div class="d-flex justify-content-end gap-2">
      <button type="button" class="btn btn-outline-secondary" (click)="cancel.emit()" [disabled]="saving">Cancel</button>
      <button type="submit" class="btn btn-primary" [disabled]="saving">
        <span *ngIf="saving" class="spinner-border spinner-border-sm me-1"></span>Create
      </button>
    </div>
  </form>`
})
export class CategoryFormComponent {
  private readonly fb = inject(FormBuilder);
  @Input() saving = false;
  @Input() set defaultType(v: CategoryType) { this.form.patchValue({ categoryType: v }); }
  @Output() save = new EventEmitter<CategoryRequest>();
  @Output() cancel = new EventEmitter<void>();

  form = this.fb.nonNullable.group({
    categoryName: ['', [Validators.required, Validators.maxLength(60)]],
    categoryType: ['Expense' as CategoryType, Validators.required]
  });

  

  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.save.emit(this.form.getRawValue());
  }
}
