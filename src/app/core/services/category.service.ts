import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Category, CategoryRequest } from '../models';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  constructor(private api: ApiService) {}
  getAll() { return this.api.getList<Category>('categories'); }
  create(req: CategoryRequest) { return this.api.post<Category>('categories', req); }
}
