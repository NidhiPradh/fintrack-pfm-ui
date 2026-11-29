import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-confirm-dialog',
  standalone: false,
  template: `
    <app-modal [title]="title" size="sm" (closed)="cancelled.emit()">
      <p class="mb-4">{{ message }}</p>
      <div class="d-flex justify-content-end gap-2">
        <button type="button" class="btn btn-outline-secondary" (click)="cancelled.emit()" [disabled]="busy">Cancel</button>
        <button type="button" class="btn" [ngClass]="danger ? 'btn-danger' : 'btn-primary'" (click)="confirmed.emit()" [disabled]="busy">
          <span *ngIf="busy" class="spinner-border spinner-border-sm me-1"></span>{{ confirmText }}
        </button>
      </div>
    </app-modal>`
})
export class ConfirmDialogComponent {
  @Input() title = 'Please confirm';
  @Input() message = 'Are you sure?';
  @Input() confirmText = 'Confirm';
  @Input() danger = true;
  @Input() busy = false;
  @Output() confirmed = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();
}
