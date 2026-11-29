import { Component, Input } from '@angular/core';

/** Progress bar that turns yellow near `warnAt` and red above 100 (use `invert` for goals where more is better). */
@Component({
  selector: 'app-progress-bar',
  standalone: false,
  template: `
    <div class="progress" style="height:10px" role="progressbar" [attr.aria-valuenow]="clamped">
      <div class="progress-bar" [ngClass]="'bg-' + color" [style.width.%]="clamped"></div>
    </div>
    <div *ngIf="showLabel" class="small text-muted mt-1">{{ percent | number:'1.0-1' }}%</div>`
})
export class ProgressBarComponent {
  @Input() percent = 0;
  @Input() warnAt = 80;
  @Input() invert = false;
  @Input() showLabel = true;

  get clamped(): number { return Math.max(0, Math.min(100, this.percent || 0)); }
  get color(): string {
    if (this.invert) { return this.percent >= 100 ? 'success' : 'primary'; }
    return this.percent > 100 ? 'danger' : this.percent >= this.warnAt ? 'warning' : 'success';
  }
}
