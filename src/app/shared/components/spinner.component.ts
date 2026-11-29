import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-spinner',
  standalone: false,
  template: `<div *ngIf="show" class="d-flex justify-content-center align-items-center py-5 text-muted gap-2">
    <div class="spinner-border spinner-border-sm text-primary"></div><span>{{ text }}</span></div>`
})
export class SpinnerComponent {
  @Input() show = false;
  @Input() text = 'Loading...';
}
