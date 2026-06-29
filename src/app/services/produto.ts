import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Produto {
  private api = 'https://api.escuelajs.co/api/v1';

  constructor(private http: HttpClient) {}

  listarProdutos() {
    return this.http.get<any[]>(`${this.api}/products`);
  }

  getProduto(id: number) {
    return this.http.get<any>(`${this.api}/products/${id}`);
  }
}
