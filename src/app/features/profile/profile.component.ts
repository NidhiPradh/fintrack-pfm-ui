import { Component, OnInit, OnDestroy } from '@angular/core';
import {FormBuilder,FormGroup,Validators} from '@angular/forms';
import { ProfileService } from '../../core/services/profile.service';
import { RegisterRequest } from '../../core/models';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.component.html',
})
export class ProfileComponent implements OnInit, OnDestroy {
  profileForm!: FormGroup;
  selectedFile: File | null = null;
  imagePreview: string | null = null;
  existingImageUrl: string | null = null;
  loading = false;
  saving = false;

  constructor(
    private fb: FormBuilder,
    private profileService: ProfileService) { }

  ngOnInit(): void {
    // 1. Create the form
    this.createForm();
    // 2. Fetch existing profile
    this.loadProfile();
  }

  // Create reactive form
  createForm(): void {
    this.profileForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required,Validators.email]],
      countryId: [null],
      stateId: [null],
      districtId: [null]
        });
  }

  // Fetch existing profile
  loadProfile(): void {
    this.loading = true;
    this.profileService.getProfile().subscribe({
      next: (response: RegisterRequest) => {
        // Populate form with existing data
        this.profileForm.patchValue({
          fullName: response.fullName,
          email: response.email,
          phone: response.phoneNumber,
          countryId: response.countryId,
          stateId: response.stateId,
          districtId: response.districtId
        });
        this.existingImageUrl = response.profilePicture || null;
        this.loading = false;
      },

      error: (error) => {
        console.error('Error loading profile', error);
        this.loading = false;
      }
    });
  }

  // Select profile picture
  onFileSelected(event: Event): void {

    const input = event.target as HTMLInputElement;

    if (!input.files || input.files.length === 0) {
      return;
    }

    const file = input.files[0];

    // Validate file type
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      alert('Only JPG, PNG and WEBP images are allowed');
      input.value = '';
      return;
    }

    // Validate file size (2 MB)
    if (file.size > 2 * 1024 * 1024) {
      alert('Image size should be less than 2 MB');
      input.value = '';
      return;
    }

    this.selectedFile = file;
    // Generate image preview
    const reader = new FileReader();
    reader.onload = () => {
      this.imagePreview = reader.result as string;
    };
    reader.readAsDataURL(file);
  }

  // Save updated profile
  saveProfile(): void {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }

    this.saving = true;
    const formData = new FormData();

    // Add text fields
    Object.keys(this.profileForm.value).forEach(key => {
      const value = this.profileForm.get(key)?.value;
      formData.append(key, value === null ? '' : String(value));
    });

    // Add image only if user selected a new one
    if (this.selectedFile) {
      formData.append(
        'profilePicture',
        this.selectedFile
      );
    }

    this.profileService.updateProfile(formData).subscribe({
      next: (response) => {
        alert('Profile updated successfully!');
        this.saving = false;
        // Reload profile to get updated image URL and data
        this.loadProfile();
        this.selectedFile = null;
        this.imagePreview = null;
      },

      error: (error) => {
        console.error('Error updating profile', error);
        alert('Unable to update profile');
        this.saving = false;

      }

    });

  }

  // Get current image
  get profileImage(): string {

    return this.imagePreview ||
           this.existingImageUrl ||
           'assets/default-profile.png';

  }

  ngOnDestroy(): void {

    // Release object URL resources if using object URLs in future
  }

}