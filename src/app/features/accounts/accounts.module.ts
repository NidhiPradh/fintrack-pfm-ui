import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { AccountsComponent } from './accounts.component';
import { AccountFormComponent } from './account-form.component';

@NgModule({
  declarations: [AccountsComponent, AccountFormComponent],
  imports: [SharedModule, RouterModule.forChild([{ path: '', component: AccountsComponent }])]
})
export class AccountsModule {}
