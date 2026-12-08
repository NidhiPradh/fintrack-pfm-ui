import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, tap, map, catchError, throwError } from 'rxjs';
import { ApiService } from './api.service';
import { TokenService } from './token.service';
import { AuthResponse, Country, District, LoginRequest, RegisterRequest, State, UserProfile } from '../models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly userSubject = new BehaviorSubject<UserProfile | null>(null);
  readonly user$ = this.userSubject.asObservable();

  constructor(private api: ApiService, private tokens: TokenService) {
    this.userSubject.next(this.profileFromToken());
  }

  get currentUser(): UserProfile | null { return this.userSubject.value; }

  /** Session is usable if we hold a valid access token or a refresh token to renew it. */
  isAuthenticated(): boolean {
    return !!this.tokens.accessToken && (!this.tokens.isExpired() || !!this.tokens.refreshToken);
  }

  login(req: LoginRequest): Observable<UserProfile | null> {
    return this.api.post<AuthResponse>('auth/login', req).pipe(
      tap(res => this.storeSession(res)),
      map(res => this.userSubject.value ?? res.user ?? null)
    );
  }

  register(formData: FormData): Observable<unknown> {
    return this.api.post('auth/register', formData);
  }
  getCountry(): Observable<Country[]> {
    return this.api.get<Country[]>('auth/get-all-Countries');
  }
 getStatesByCountry(countryId: number): Observable<State[]> {
    return this.api.get<State[]>(`auth/${countryId}/get-states-by-country`);
  }

  getDistrictsByState(stateId: number): Observable<District[]> {
    return this.api.get<District[]>(`auth/${stateId}/get-districts-by-state`);
  }

  /** Called by the interceptor on 401. */
  refresh(): Observable<AuthResponse> {
    const refreshToken = this.tokens.refreshToken;
    if (!refreshToken) { return throwError(() => new Error('No refresh token')); }
    return this.api.post<AuthResponse>('auth/refresh', { refreshToken }).pipe(tap(res => this.storeSession(res)));
  }

  logout(): Observable<void> {
    const refreshToken = this.tokens.refreshToken;
    const done = () => { this.tokens.clear(); this.userSubject.next(null); };
    if (!refreshToken) { done(); return of(void 0); }
    return this.api.post<void>('auth/logout', { refreshToken }).pipe(
      catchError(() => of(void 0)), // always clear locally even if the API call fails
      tap(done),
      map(() => void 0)
    );
  }

  clearSession(): void { this.tokens.clear(); this.userSubject.next(null); }

  private storeSession(res: AuthResponse): void {
    const access = res.accessToken ?? (res as any).token;
    this.tokens.save(access, res.refreshToken);
    this.userSubject.next(res.user ?? this.profileFromToken());
  }

  private profileFromToken(): UserProfile | null {
    const c = this.tokens.decode();
    if (!c) { return null; }
    const email = c['email'] ?? c['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'] ?? '';
    const name = c['name'] ?? c['unique_name'] ?? c['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'] ?? email;
    const id = c['sub'] ?? c['nameid'] ?? c['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'];
    return { userId: id ? Number(id) : undefined, fullName: name, email };
  }
}
