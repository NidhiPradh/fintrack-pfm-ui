import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  standalone: false,
  template: `
    <div class="card h-100">
      <div class="card-body d-flex align-items-center gap-3">
        <div class="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
             style="width:48px;height:48px" [ngClass]="'bg-' + variant + '-subtle text-' + variant">
          <i class="bi fs-4" [ngClass]="'bi-' + icon"></i>
        </div>
        <div class="min-w-0">
          <div class="text-muted small">{{ label }}</div>
          <div class="fs-5 fw-semibold text-truncate">
            <ng-container *ngIf="format === 'currency'; else plain">{{ value | currency:'INR':'symbol':'1.2-2' }}</ng-container>
            <ng-template #plain>{{ value }}<span *ngIf="format === 'percent'">%</span></ng-template>
          </div>
          <div *ngIf="hint" class="small text-muted">{{ hint }}</div>
        </div>
      </div>
    </div>`
})
export class StatCardComponent {
  @Input({ required: true }) label = '';
  @Input() value: number | string | null = 0;
  @Input() icon = 'cash-stack';
  @Input() variant: 'primary' | 'success' | 'danger' | 'warning' | 'info' = 'primary';
  @Input() format: 'currency' | 'percent' | 'text' = 'currency';
  @Input() hint = '';
}
