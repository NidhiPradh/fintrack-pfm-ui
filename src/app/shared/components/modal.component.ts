import { Component, EventEmitter, HostListener, Input, Output } from '@angular/core';

/** Bootstrap-styled modal driven by Angular (no bootstrap JS needed). Render with *ngIf and listen to (closed). */
@Component({
  selector: 'app-modal',
  standalone: false,
  template: `
    <div class="modal fade show d-block" tabindex="-1" role="dialog" aria-modal="true" (click)="onBackdrop($event)">
      <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable" [ngClass]="size ? 'modal-' + size : ''">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ title }}</h5>
            <button type="button" class="btn-close" aria-label="Close" (click)="closed.emit()"></button>
          </div>
          <div class="modal-body"><ng-content></ng-content></div>
        </div>
      </div>
    </div>
    <div class="modal-backdrop fade show"></div>`
})
export class ModalComponent {
  @Input() title = '';
  @Input() size: '' | 'sm' | 'lg' = '';
  @Output() closed = new EventEmitter<void>();

  @HostListener('document:keydown.escape') onEsc() { this.closed.emit(); }
  onBackdrop(e: MouseEvent) { if ((e.target as HTMLElement).classList.contains('modal')) { this.closed.emit(); } }
}
