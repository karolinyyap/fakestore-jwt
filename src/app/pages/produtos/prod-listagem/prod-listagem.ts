import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Produto } from '../../../services/produto';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Navbar } from '../../../components/navbar/navbar';

@Component({
  selector: 'app-prod-listagem',
  imports: [CommonModule, FormsModule, Navbar],
  templateUrl: './prod-listagem.html',
  styleUrl: './prod-listagem.css',
})
export class ProdListagem implements OnInit {
  produtos: any[] = [];
  produtosFiltrados: any[] = [];

  filtro = '';

  constructor(
    private service: Produto,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.listarProdutos();
  }

  listarProdutos() {
    this.service.listarProdutos().subscribe({
      next: (dados) => {
        this.produtos = dados;
        this.produtosFiltrados = dados;
        this.cdr.detectChanges();
      },
      error: () => {
        alert('Erro ao carregar os produtos.');
      },
    });
  }

  filtrar() {
    this.produtosFiltrados = this.produtos.filter((produto) =>
      produto.title.toLowerCase().includes(this.filtro.toLowerCase()),
    );
  }

  incluir() {
    this.router.navigate(['/produtos/incluir']);
  }

  editar(id: number) {
    this.router.navigate(['/produtos/editar', id]);
  }

  excluir(id: number) {
    const confirmar = confirm('Deseja realmente excluir este produto?');

    if (!confirmar) return;

    this.produtos = this.produtos.filter((p) => p.id !== id);
    this.produtosFiltrados = [...this.produtos];
  }
}
