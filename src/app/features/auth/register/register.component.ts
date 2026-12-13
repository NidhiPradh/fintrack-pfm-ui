import { Component, inject, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';
import { Country, District, State } from '../../../core/models';

const passwordsMatch = (g: AbstractControl): ValidationErrors | null =>
  g.get('password')?.value === g.get('confirmPassword')?.value ? null : { mismatch: true };

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.component.html',
})
export class RegisterComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  loading = false;
  countries: Country[] = [];
  states: State[] = [];
  districts: District[] = [];

  form = this.fb.nonNullable.group(
    {
      fullName: ['', [Validators.required, Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required],
      countryId: [null, Validators.required],
      stateId: [null, Validators.required],
      districtId: [null, Validators.required],
    },
    { validators: passwordsMatch },
  );

  constructor(
    private auth: AuthService,
    private router: Router,
    private notify: NotificationService,
  ) {}

  ngOnInit(): void {
    this.auth.getCountry().subscribe({
      next: (countries) => {
        this.countries = countries;
        console.log('Countries loaded:', countries);
      },
      error: () => {
        this.notify.error('Failed to load countries.');
      },
    });
  }
  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { fullName, email, password, countryId, stateId, districtId } = this.form.getRawValue();
    this.loading = true;

    this.auth
      .register({
        fullName,
        email,
        password,
        countryId: Number(countryId),
        stateId: Number(stateId),
        districtId: Number(districtId),
      })
      .subscribe({
        next: () => {
          this.notify.success('Account created. Please sign in.');
          this.router.navigate(['/auth/login']);
        },
        error: () => {
          this.loading = false;
        },
      });
  }
  onCountryChange(event: Event): void {
    const countryId = Number((event.target as HTMLSelectElement).value);
    this.form.controls.stateId.setValue(null);
    this.form.controls.districtId.setValue(null);
    this.states = [];
    this.districts = [];

    if (!countryId) return;
    this.auth.getStatesByCountry(countryId).subscribe({
      next: (states) => {
        this.states = states;
      },
      error: () => {
        this.notify.error('Failed to load states.');
      },
    });
  }
  onStateChange(event: Event): void {
    const stateId = Number((event.target as HTMLSelectElement).value);
    // Clear previous district selection
    this.form.patchValue({
      districtId: null,
    });
    this.districts = [];
    if (!stateId) {
      return;
    }
    this.auth.getDistrictsByState(stateId).subscribe({
      next: (districts) => {
        this.districts = districts;
      },
      error: () => {
        this.notify.error('Failed to load districts.');
      },
    });
  }
}
