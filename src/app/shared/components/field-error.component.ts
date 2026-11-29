import { Component, Input } from '@angular/core';
import { AbstractControl } from '@angular/forms';

/** Shows the first validation message of a control once it is touched/dirty. */
@Component({
  selector: 'app-field-error',
  standalone: false,
  template: `<div class="invalid-feedback d-block" *ngIf="control && control.invalid && (control.touched || control.dirty)">{{ message }}</div>`
})
export class FieldErrorComponent {
  @Input() control: AbstractControl | null = null;
  @Input() label = 'This field';

  get message(): string {
    const e = this.control?.errors;
    if (!e) { return ''; }
    if (e['required']) { return `${this.label} is required.`; }
    if (e['email']) { return 'Enter a valid email address.'; }
    if (e['min']) { return `${this.label} must be at least ${e['min'].min}.`; }
    if (e['minlength']) { return `${this.label} must be at least ${e['minlength'].requiredLength} characters.`; }
    if (e['maxlength']) { return `${this.label} is too long.`; }
    if (e['mismatch']) { return 'Values do not match.'; }
    if (e['sameAccount']) { return 'Source and destination must differ.'; }
    return 'Invalid value.';
  }
}
