import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { RecurringComponent } from './recurring.component';
import { RecurringFormComponent } from './recurring-form.component';

@NgModule({
  declarations: [RecurringComponent, RecurringFormComponent],
  imports: [SharedModule, RouterModule.forChild([{ path: '', component: RecurringComponent }])]
})
export class RecurringModule {}
