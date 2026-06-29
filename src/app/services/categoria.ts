import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Categoria {
  private api = 'https://api.escuelajs.co/api/v1/categories';

  constructor(private http: HttpClient) {}

  listarCategorias() {
    return this.http.get<any[]>(this.api);
  }

  getCategoria(id: number) {
    return this.http.get<any>(`${this.api}/${id}`);
  }
}
