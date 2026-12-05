import { Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services';

@Component({ selector: 'app-login', 
  standalone: false, 
  templateUrl: './login.component.html'
 })
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  loading = false;
  showPassword = false;
  readonly expired = !!inject(ActivatedRoute).snapshot.queryParamMap.get('expired');

  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  });

  constructor(private auth: AuthService, private router: Router, 
    private route: ActivatedRoute, private notification: NotificationService) {}

  submit(): void {
    if (this.form.invalid) 
      { 
        this.form.markAllAsTouched(); 
        return; 
      }
    this.loading = true;
    this.auth.login(this.form.getRawValue()).subscribe({
      next: () => {
        this.router.navigateByUrl(this.route.snapshot.queryParamMap.get('returnUrl') || '/dashboard'),
      this.notification.success('Login successful!');
      },
      error: () => {
        this.loading = false;
        this.notification.error('Login failed. Please check your credentials and try again.');
      }
    });
  
  }
}
