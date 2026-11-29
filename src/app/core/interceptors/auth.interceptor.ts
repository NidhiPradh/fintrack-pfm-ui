import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable, Injector } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, catchError, filter, switchMap, take, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthService } from '../services/auth.service';
import { TokenService } from '../services/token.service';

const PUBLIC_PATHS = ['/auth/login', '/auth/register', '/auth/refresh'];

/**
 * Attaches `Authorization: Bearer <token>` to API calls. On a 401 it refreshes the token once
 * (concurrent requests wait for the same refresh) and replays the request; if refresh fails the user is logged out.
 */
@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  private refreshing = false;
  private readonly refreshedToken$ = new BehaviorSubject<string | null>(null);

  // AuthService is resolved lazily: it depends on HttpClient, which depends on this interceptor.
  constructor(private tokens: TokenService, private injector: Injector, private router: Router) {}

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    if (!req.url.startsWith(environment.apiUrl) || PUBLIC_PATHS.some(p => req.url.endsWith(p))) {
      return next.handle(req);
    }
    return next.handle(this.withToken(req, this.tokens.accessToken)).pipe(
      catchError(err => {
        if (err instanceof HttpErrorResponse && err.status === 401) { return this.handle401(req, next); }
        return throwError(() => err);
      })
    );
  }

  private withToken(req: HttpRequest<unknown>, token: string | null): HttpRequest<unknown> {
    return token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;
  }

  private handle401(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const auth = this.injector.get(AuthService);

    if (!this.tokens.refreshToken) { return this.forceLogout(auth); }

    if (!this.refreshing) {
      this.refreshing = true;
      this.refreshedToken$.next(null);
      return auth.refresh().pipe(
        switchMap(res => {
          this.refreshing = false;
          const token = res.accessToken ?? (res as any).token;
          this.refreshedToken$.next(token);
          return next.handle(this.withToken(req, token));
        }),
        catchError(err => { this.refreshing = false; return this.forceLogout(auth, err); })
      );
    }

    // A refresh is already in flight: wait for it, then replay.
    return this.refreshedToken$.pipe(
      filter((t): t is string => t !== null),
      take(1),
      switchMap(token => next.handle(this.withToken(req, token)))
    );
  }

  private forceLogout(auth: AuthService, err: unknown = new Error('Session expired')): Observable<never> {
    auth.clearSession();
    this.router.navigate(['/auth/login'], { queryParams: { returnUrl: this.router.url, expired: 1 } });
    return throwError(() => err);
  }
}
