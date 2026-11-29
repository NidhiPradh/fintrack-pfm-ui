import { Component, EventEmitter, Input, OnChanges, Output, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ValidationErrors, Validators } from '@angular/forms';
import { GOAL_STATUSES, SavingsGoal, SavingsGoalRequest } from '../../core/models';

const currentWithinTarget = (g: AbstractControl): ValidationErrors | null =>
  Number(g.get('currentAmount')?.value) > Number(g.get('targetAmount')?.value) ? { exceedsTarget: true } : null;

@Component({ selector: 'app-goal-form', standalone: false, templateUrl: './goal-form.component.html' })
export class GoalFormComponent implements OnChanges {
  private readonly fb = inject(FormBuilder);
  @Input() goal: SavingsGoal | null = null;
  @Input() saving = false;
  @Output() save = new EventEmitter<SavingsGoalRequest>();
  @Output() cancel = new EventEmitter<void>();

  readonly statuses = GOAL_STATUSES;
  form = this.fb.nonNullable.group({
    goalName: ['', [Validators.required, Validators.maxLength(100)]],
    targetAmount: [null as number | null, [Validators.required, Validators.min(0.01)]],
    currentAmount: [0, [Validators.required, Validators.min(0)]],
    targetDate: [''],
    status: ['Active' as SavingsGoal['status']]
  }, { validators: currentWithinTarget });

  

  ngOnChanges(): void {
    if (this.goal) { this.form.patchValue({ ...this.goal, targetDate: this.goal.targetDate?.substring(0, 10) ?? '' }); }
  }

  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const v = this.form.getRawValue();
    this.save.emit({
      goalName: v.goalName.trim(), targetAmount: Number(v.targetAmount), currentAmount: Number(v.currentAmount),
      targetDate: v.targetDate || null,
      // Reaching the target completes the goal (unless it was cancelled).
      status: v.status !== 'Cancelled' && Number(v.currentAmount) >= Number(v.targetAmount) ? 'Completed' : v.status
    });
  }
}
