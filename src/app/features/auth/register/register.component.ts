
import { Component, inject, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';
import { Country, District, State } from '../../../core/models';

const passwordsMatch = (g: AbstractControl): ValidationErrors | null =>
  g.get('password')?.value === g.get('confirmPassword')?.value
    ? null
    : { mismatch: true };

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

  selectedFile: File | null = null;

  form = this.fb.nonNullable.group(
    {
      fullName: ['', [Validators.required, Validators.maxLength(150), Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(254)]],
      password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(100)]],
      confirmPassword: ['', Validators.required],
      countryId: [0, Validators.required],
      stateId: [0, Validators.required],
      districtId: [0, Validators.required],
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

  // Capture selected image
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }

  submit(): void {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const {
      fullName,
      email,
      password,
      countryId,
      stateId,
      districtId
    } = this.form.getRawValue();

    // Create FormData
    const formData = new FormData();

    formData.append('FullName', fullName);
    formData.append('Email', email);
    formData.append('Password', password);

    formData.append('CountryId', String(countryId));
    formData.append('StateId', String(stateId));
    formData.append('DistrictId', String(districtId));

    if (this.selectedFile) {
      formData.append('ProfileImage', this.selectedFile);
    }

    this.loading = true;

    this.auth.register(formData).subscribe({
      next: () => {
        this.notify.success('Account created. Please sign in.');
        this.router.navigate(['/auth/login']);
      },
      error: () => {
        this.notify.error('Failed to create account.');
        this.loading = false;
      },
    });
  }

  onCountryChange(event: Event): void {
    const countryId = Number((event.target as HTMLSelectElement).value);

    this.form.controls.stateId.setValue(0);
    this.form.controls.districtId.setValue(0);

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

    this.form.controls.districtId.setValue(0);
    this.districts = [];

    if (!stateId) return;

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
