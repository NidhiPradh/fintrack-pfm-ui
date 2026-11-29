import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';
import { NotificationService } from '../services/notification.service';

/** Converts HTTP failures into a readable toast. 401s are handled by AuthInterceptor. */
@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor(private notify: NotificationService) {}

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(req).pipe(
      catchError((err: HttpErrorResponse) => {
        if (err.status !== 401) { this.notify.error(this.messageOf(err)); }
        return throwError(() => err);
      })
    );
  }

  private messageOf(err: HttpErrorResponse): string {
    if (err.status === 0) { return 'Cannot reach the server. Check that the API is running and CORS is configured.'; }
    const b = err.error;
    if (typeof b === 'string' && b.trim()) { return b; }
    if (b?.errors && typeof b.errors === 'object') {          // ASP.NET ValidationProblemDetails
      const all = Object.values(b.errors).flat() as string[];
      if (all.length) { return all.join(' '); }
    }
    if (b?.detail) { return b.detail; }
    if (b?.message) { return b.message; }
    if (b?.title) { return b.title; }
    if (err.status === 403) { return 'You do not have permission to do that.'; }
    if (err.status === 404) { return 'The requested item was not found.'; }
    if (err.status >= 500) { return 'Server error. Please try again later.'; }
    return 'Something went wrong.';
  }
}
