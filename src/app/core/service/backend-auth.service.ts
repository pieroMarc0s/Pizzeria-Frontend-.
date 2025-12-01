// src/app/core/service/backend-auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export interface BackendLoginResponse {
  username: string;
  token: string;
  roles: string[];
}

@Injectable({
  providedIn: 'root'
})
export class BackendAuthService {
  private apiUrl = 'http://localhost:8080/api/auth';
  private storageKey = 'pizzeriaStaffAuth';

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<BackendLoginResponse> {
    return this.http
      .post<BackendLoginResponse>(`${this.apiUrl}/login`, { username, password })
      .pipe(
        tap(res => {
          localStorage.setItem(this.storageKey, JSON.stringify(res));
        })
      );
  }

  logout(): void {
    localStorage.removeItem(this.storageKey);
  }

  private getAuthData(): BackendLoginResponse | null {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as BackendLoginResponse;
    } catch {
      return null;
    }
  }

  getToken(): string | null {
    return this.getAuthData()?.token ?? null;
  }

  getUsername(): string | null {
    return this.getAuthData()?.username ?? null;
  }

  getRoles(): string[] {
    return this.getAuthData()?.roles ?? [];
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}
