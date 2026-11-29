import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { MainLayoutComponent } from './main-layout.component';
import { AuthLayoutComponent } from './auth-layout.component';

@NgModule({
  declarations: [MainLayoutComponent, AuthLayoutComponent],
  imports: [SharedModule]
})
export class LayoutModule {}
