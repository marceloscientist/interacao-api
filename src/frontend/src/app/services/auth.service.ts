import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

interface LoginResponse {
  token: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly tokenKey = 'auth_token';
  private readonly loginUrl = 'http://localhost:3000/login';

  constructor(private http: HttpClient, private snackBar: MatSnackBar) {}

  login(email: string, senha: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(this.loginUrl, { email, senha }).pipe(
      tap((res) => this.setToken(res.token)),
      catchError((err) => this.handleError(err))
    );
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
  }

  setToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  showMessage(message: string, isError = false): void {
    this.snackBar.open(message, 'X', {
      duration: 3000,
      panelClass: isError ? ['snack-error'] : ['snack-success'],
    });
  }

  private handleError(err: HttpErrorResponse) {
    if (err.status === 401) {
      this.showMessage('Usuário/Senha incorretos', true);
    } else if (err.status === 0) {
      this.showMessage('Falha de conexão com o servidor', true);
    } else {
      this.showMessage('Erro ao fazer login', true);
    }
    return throwError(() => err);
  }
}
