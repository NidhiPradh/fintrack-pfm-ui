import { Injectable } from '@angular/core';

const ACCESS_KEY = 'ft_access_token';
const REFRESH_KEY = 'ft_refresh_token';

/**
 * Single place that reads/writes JWTs.
 * NOTE: localStorage is simple but readable by any XSS payload. For higher security,
 * serve the refresh token as an HttpOnly cookie from the API instead.
 */
@Injectable({ providedIn: 'root' })
export class TokenService {
  get accessToken(): string | null { return localStorage.getItem(ACCESS_KEY); }
  get refreshToken(): string | null { return localStorage.getItem(REFRESH_KEY); }

  save(accessToken: string, refreshToken?: string | null): void {
    localStorage.setItem(ACCESS_KEY, accessToken);
    if (refreshToken) { localStorage.setItem(REFRESH_KEY, refreshToken); }
  }

  clear(): void {
    localStorage.removeItem(ACCESS_KEY);
    localStorage.removeItem(REFRESH_KEY);
  }

  decode(token: string | null = this.accessToken): Record<string, any> | null {
    if (!token) { return null; }
    try {
      const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      const json = decodeURIComponent(
        atob(payload).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join('')
      );
      return JSON.parse(json);
    } catch {
      return null;
    }
  }

  /** True when the token is missing or expires within `skewSeconds`. */
  isExpired(token: string | null = this.accessToken, skewSeconds = 10): boolean {
    const exp = this.decode(token)?.['exp'];
    if (!exp) { return true; }
    return Date.now() / 1000 >= exp - skewSeconds;
  }
}
