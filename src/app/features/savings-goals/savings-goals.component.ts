import { Component, OnInit } from '@angular/core';
import { SavingsGoal, SavingsGoalRequest } from '../../core/models';
import { NotificationService } from '../../core/services/notification.service';
import { SavingsGoalService } from '../../core/services/savings-goal.service';

@Component({ selector: 'app-savings-goals', standalone: false, templateUrl: './savings-goals.component.html' })
export class SavingsGoalsComponent implements OnInit {
  goals: SavingsGoal[] = [];
  loading = false;
  saving = false;
  showForm = false;
  editing: SavingsGoal | null = null;

  constructor(private svc: SavingsGoalService, private notify: NotificationService) {}

  ngOnInit(): void { this.load(); }

  get active(): SavingsGoal[] { return this.goals.filter(g => g.status === 'Active'); }
  get closed(): SavingsGoal[] { return this.goals.filter(g => g.status !== 'Active'); }

  percent(g: SavingsGoal): number { return g.targetAmount ? (g.currentAmount / g.targetAmount) * 100 : 0; }

  load(): void {
    this.loading = true;
    this.svc.getAll().subscribe({
      next: list => { this.goals = list; this.loading = false; },
      error: () => (this.loading = false)
    });
  }

  openForm(g: SavingsGoal | null = null): void { this.editing = g; this.showForm = true; }
  closeForm(): void { this.showForm = false; this.editing = null; }

  save(req: SavingsGoalRequest): void {
    this.saving = true;
    const call = this.editing ? this.svc.update(this.editing.goalId, req) : this.svc.create(req);
    call.subscribe({
      next: () => { this.notify.success(this.editing ? 'Goal updated.' : 'Goal created.'); this.saving = false; this.closeForm(); this.load(); },
      error: () => (this.saving = false)
    });
  }
}
