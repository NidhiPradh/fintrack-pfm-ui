import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { SavingsGoal, SavingsGoalRequest } from '../models';

@Injectable({ providedIn: 'root' })
export class SavingsGoalService {
  constructor(private api: ApiService) {}
  getAll() { return this.api.getList<SavingsGoal>('savings-goals'); }
  create(req: SavingsGoalRequest) { return this.api.post<SavingsGoal>('savings-goals', req); }
  update(id: number, req: SavingsGoalRequest) { return this.api.put<SavingsGoal>(`savings-goals/${id}`, req); }
}
