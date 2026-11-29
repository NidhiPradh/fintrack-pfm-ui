import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { BudgetsComponent } from './budgets.component';
import { BudgetFormComponent } from './budget-form.component';

@NgModule({
  declarations: [BudgetsComponent, BudgetFormComponent],
  imports: [SharedModule, RouterModule.forChild([{ path: '', component: BudgetsComponent }])]
})
export class BudgetsModule {}
