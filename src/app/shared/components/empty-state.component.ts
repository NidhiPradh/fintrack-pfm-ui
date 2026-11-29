import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  standalone: false,
  template: `<div class="text-center text-muted py-5">
    <i class="bi display-5 d-block mb-2" [ngClass]="'bi-' + icon"></i>
    <div class="fw-semibold">{{ title }}</div><div class="small mb-2">{{ message }}</div>
    <ng-content></ng-content></div>`
})
export class EmptyStateComponent {
  @Input() icon = 'inbox';
  @Input() title = 'Nothing here yet';
  @Input() message = '';
}
