import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private api = 'https://api.escuelajs.co/api/v1';

  constructor(private http: HttpClient) {}

  login(email: string, password: string) {
    return this.http.get<any[]>(`${this.api}/users`).pipe(
      map((users) => {
        console.log(users);
        const user = users.find((u) => u.email === email && u.password === password);

        if (!user) {
          throw new Error('E-mail ou senha inválidos.');
        }

        const token = btoa(
          JSON.stringify({
            id: user.id,
            email: user.email,
            nome: user.name,
            exp: Date.now() + 1000 * 60 * 60, // 1 hora
          }),
        );

        localStorage.setItem('token', token);

        return {
          token,
          user,
        };
      }),
    );
  }

  logout() {
    localStorage.removeItem('token');
  }

  getToken() {
    return localStorage.getItem('token');
  }

  isAuthenticated() {
    return this.getToken() !== null;
  }
}
