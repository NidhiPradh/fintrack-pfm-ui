import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';

/**
 * Thin wrapper over HttpClient: prefixes the base URL, builds query params and
 * unwraps common response envelopes ({ data: ... } or { items: [...] }).
 */
@Injectable({ providedIn: 'root' })
export class ApiService {
  readonly baseUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  get<T>(path: string, params?: Record<string, unknown>): Observable<T> {
    return this.http.get<unknown>(this.url(path), { params: this.toParams(params) }).pipe(map(r => this.unwrap<T>(r)));
  }

  getList<T>(path: string, params?: Record<string, unknown>): Observable<T[]> {
    return this.get<unknown>(path, params).pipe(map(r => {
      if (Array.isArray(r)) { return r as T[]; }
      const items = (r as any)?.items ?? (r as any)?.results;
      return Array.isArray(items) ? (items as T[]) : [];
    }));
  }

  post<T>(path: string, body?: unknown): Observable<T> {
    return this.http.post<unknown>(this.url(path), body ?? {}).pipe(map(r => this.unwrap<T>(r)));
  }

  put<T>(path: string, body: unknown): Observable<T> {
    return this.http.put<unknown>(this.url(path), body).pipe(map(r => this.unwrap<T>(r)));
  }

  delete<T = void>(path: string): Observable<T> {
    return this.http.delete<unknown>(this.url(path)).pipe(map(r => this.unwrap<T>(r)));
  }

  private url(path: string): string { return `${this.baseUrl}/${path.replace(/^\//, '')}`; }

  private toParams(params?: Record<string, unknown>): HttpParams {
    let p = new HttpParams();
    Object.entries(params ?? {}).forEach(([k, v]) => {
      if (v !== null && v !== undefined && v !== '') { p = p.set(k, String(v)); }
    });
    return p;
  }

  private unwrap<T>(body: any): T {
    if (body && typeof body === 'object' && !Array.isArray(body) && 'data' in body
        && ('success' in body || 'isSuccess' in body || 'message' in body)) {
      return body.data as T;
    }
    return body as T;
  }
}
