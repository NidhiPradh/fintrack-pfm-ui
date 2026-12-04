import { Component } from '@angular/core';
import { NotificationService } from '../../core/services/notification.service';

@Component({
  selector: 'app-toast-container',
  standalone: false,
  template: `
    <div class="toast-container position-fixed top-0 end-0 p-3" style="z-index:2000">
      <div *ngFor="let t of notify.toasts$ | async" class="toast show align-items-center border-0 text-white mb-2" [ngClass]="'bg-' + t.type" role="alert">
      <!-- async pipe is used to subscribe to the observable and get the latest value of the toasts array. The *ngFor directive is used to iterate over the toasts array and create a toast element for each toast object.   -->
      <div class="d-flex">
          <div class="toast-body">{{ t.message }}</div>
          <button type="button" class="btn-close btn-close-white me-2 m-auto" (click)="notify.dismiss(t.id)"></button>
        </div>
      </div>
    </div>`
})
export class ToastContainerComponent {
  constructor(public notify: NotificationService) {}
}
