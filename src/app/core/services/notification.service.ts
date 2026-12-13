import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Toast 
{ id: number;
  type: 'success' | 'danger' | 'warning' | 'info'; 
  message: string; 
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private seq = 0;
  private readonly subject = new BehaviorSubject<Toast[]>([]);
  readonly toasts$ = this.subject.asObservable();//converted to observable from behaviour subject
  success(message: string) { this.push('success', message); }
  error(message: string) { this.push('danger', message, 6000); }
  warning(message: string) { this.push('warning', message); }
  info(message: string) { this.push('info', message); }
  dismiss(id: number) { this.subject.next(this.subject.value.filter(t => t.id !== id)); }

  private push(type: Toast['type'], message: string, ttl = 4000) {
    const toast = { id: ++this.seq, type, message };
    this.subject.next([...this.subject.value, toast]);
    setTimeout(() => this.dismiss(toast.id), ttl);
  }
}
