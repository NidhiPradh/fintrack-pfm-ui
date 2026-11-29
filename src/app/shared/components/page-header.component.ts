import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-page-header',
  standalone: false,
  template: `
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
      <div>
        <h1 class="h3 mb-0"><i *ngIf="icon" class="bi me-2 text-primary" [ngClass]="'bi-' + icon"></i>{{ title }}</h1>
        <p *ngIf="subtitle" class="text-muted mb-0">{{ subtitle }}</p>
      </div>
      <div class="d-flex gap-2 align-items-center"><ng-content></ng-content></div>
    </div>`
})
export class PageHeaderComponent {
  @Input({ required: true }) title = '';
  @Input() subtitle = '';
  @Input() icon = '';
}
