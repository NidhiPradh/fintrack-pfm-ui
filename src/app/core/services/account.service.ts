import { Injectable } from '@angular/core';
import { Observable, forkJoin, map, of, switchMap } from 'rxjs';
import { ApiService } from './api.service';
import { Account, AccountRequest } from '../models';

@Injectable({ providedIn: 'root' })
export class AccountService {
  constructor(private api: ApiService) {}

  /** Lists accounts and fills in currentBalance (via /accounts/{id}/balance) if the list omits it. */
  getAll(): Observable<Account[]> {
    return this.api.getList<Account>('accounts').pipe(
      switchMap(list => {
        if (!list.length) { return of(list); }
        return forkJoin(list.map(a => a.currentBalance !== undefined && a.currentBalance !== null
          ? of(a)
          : this.getBalance(a.accountId).pipe(map(b => ({ ...a, currentBalance: b }))))
        );
      })
    );
  }

  getBalance(id: number): Observable<number> {
    return this.api.get<any>(`accounts/${id}/balance`).pipe(
      map(r => typeof r === 'number' ? r : Number(r?.currentBalance ?? r?.balance ?? 0))
    );
  }

  create(req: AccountRequest) { return this.api.post<Account>('accounts', req); }
  update(id: number, req: AccountRequest) { return this.api.put<Account>(`accounts/${id}`, req); }
  deactivate(id: number) { return this.api.delete(`accounts/${id}`); }
}
