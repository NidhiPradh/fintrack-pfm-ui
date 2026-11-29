import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Transfer, TransferRequest } from '../models';

@Injectable({ providedIn: 'root' })
export class TransferService {
  constructor(private api: ApiService) {}
  getAll() { return this.api.getList<Transfer>('transfers'); }
  create(req: TransferRequest) { return this.api.post<Transfer>('transfers', req); }
}
