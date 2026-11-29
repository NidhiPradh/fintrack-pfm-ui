import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { TransfersComponent } from './transfers.component';
import { TransferFormComponent } from './transfer-form.component';

@NgModule({
  declarations: [TransfersComponent, TransferFormComponent],
  imports: [SharedModule, RouterModule.forChild([{ path: '', component: TransfersComponent }])]
})
export class TransfersModule {}
