import { Component, OnInit } from '@angular/core';
import { Category, CategoryRequest, CategoryType } from '../../core/models';
import { CategoryService } from '../../core/services/category.service';
import { NotificationService } from '../../core/services/notification.service';

@Component({ selector: 'app-categories', standalone: false, templateUrl: './categories.component.html' })
export class CategoriesComponent implements OnInit {
  categories: Category[] = [];
  tab: CategoryType = 'Expense';
  loading = false;
  saving = false;
  showForm = false;

  constructor(private svc: CategoryService, private notify: NotificationService) {}

  ngOnInit(): void { this.load(); }

  get visible(): Category[] { return this.categories.filter(c => c.categoryType === this.tab); }

  load(): void {
    this.loading = true;
    this.svc.getAll().subscribe({
      next: list => { this.categories = list; this.loading = false; },
      error: () => (this.loading = false)
    });
  }

  save(req: CategoryRequest): void {
    this.saving = true;
    this.svc.create(req).subscribe({
      next: () => { this.notify.success('Category created.'); this.saving = false; this.showForm = false; this.tab = req.categoryType; this.load(); },
      error: () => (this.saving = false)
    });
  }
}
