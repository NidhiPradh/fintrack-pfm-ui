import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { TransactionsComponent } from './transactions.component';
import { TransactionFormComponent } from './transaction-form.component';

@NgModule({
  declarations: [TransactionsComponent, TransactionFormComponent],
  imports: [SharedModule, RouterModule.forChild([{ path: '', component: TransactionsComponent }])]
})
export class TransactionsModule {}
