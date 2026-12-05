import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { PageHeaderComponent } from './components/page-header.component';
import { StatCardComponent } from './components/stat-card.component';
import { ModalComponent } from './components/modal.component';
import { ConfirmDialogComponent } from './components/confirm-dialog.component';
import { SpinnerComponent } from './components/spinner.component';
import { EmptyStateComponent } from './components/empty-state.component';
import { FieldErrorComponent } from './components/field-error.component';
import { ProgressBarComponent } from './components/progress-bar.component';
import { ToastContainerComponent } from './components/toast-container.component';
import { LookupPipe } from './pipes/lookup.pipe';
import { ProfileComponent } from '../features/profile/profile.component';

const DECLARATIONS = [
  PageHeaderComponent, StatCardComponent, ModalComponent, ConfirmDialogComponent, SpinnerComponent,
  EmptyStateComponent,ProfileComponent, FieldErrorComponent, ProgressBarComponent, ToastContainerComponent, LookupPipe
];

/** Reusable UI + common Angular modules. Import into every feature module. */
@NgModule({
  declarations: DECLARATIONS,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  exports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule, ...DECLARATIONS]
})
export class SharedModule {}
