import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { SavingsGoalsComponent } from './savings-goals.component';
import { GoalFormComponent } from './goal-form.component';

@NgModule({
  declarations: [SavingsGoalsComponent, GoalFormComponent],
  imports: [SharedModule, RouterModule.forChild([{ path: '', component: SavingsGoalsComponent }])]
})
export class SavingsGoalsModule {}
