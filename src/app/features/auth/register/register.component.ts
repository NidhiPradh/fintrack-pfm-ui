import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';

const passwordsMatch = (g: AbstractControl): ValidationErrors | null =>
  g.get('password')?.value === g.get('confirmPassword')?.value ? null : { mismatch: true };

@Component({ selector: 'app-register', standalone: false, templateUrl: './register.component.html' })
export class RegisterComponent {
  private readonly fb = inject(FormBuilder);
  loading = false;

  form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    confirmPassword: ['', Validators.required]
  }, { validators: passwordsMatch });

  constructor(private auth: AuthService, private router: Router, private notify: NotificationService) {}

  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const { fullName, email, password } = this.form.getRawValue();
    this.loading = true;
    this.auth.register({ fullName, email, password }).subscribe({
      next: () => { this.notify.success('Account created. Please sign in.'); this.router.navigate(['/auth/login']); },
      error: () => (this.loading = false)
    });
  }
}
