import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { CategoriesComponent } from './categories.component';
import { CategoryFormComponent } from './category-form.component';

@NgModule({
  declarations: [CategoriesComponent, CategoryFormComponent],
  imports: [SharedModule, RouterModule.forChild([{ path: '', component: CategoriesComponent }])]
})
export class CategoriesModule {}
