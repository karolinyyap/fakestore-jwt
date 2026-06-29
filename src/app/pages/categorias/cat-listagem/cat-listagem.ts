import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Categoria } from '../../../services/categoria';
import { Navbar } from '../../../components/navbar/navbar';

@Component({
  selector: 'app-cat-listagem',
  imports: [CommonModule, FormsModule, Navbar],
  templateUrl: './cat-listagem.html',
  styleUrl: './cat-listagem.css',
})
export class CatListagem implements OnInit {
  categorias: any[] = [];
  categoriasFiltradas: any[] = [];

  filtro = '';

  constructor(
    private service: Categoria,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.listarCategorias();
  }

  listarCategorias() {
    this.service.listarCategorias().subscribe({
      next: (dados) => {
        this.categorias = dados;
        this.categoriasFiltradas = dados;
        this.cdr.detectChanges();
      },

      error: () => {
        alert('Erro ao carregar categorias.');
      },
    });
  }

  filtrar() {
    this.categoriasFiltradas = this.categorias.filter((c) =>
      c.name.toLowerCase().includes(this.filtro.toLowerCase()),
    );
  }

  incluir() {
    this.router.navigate(['/categorias/incluir']);
  }

  editar(id: number) {
    this.router.navigate(['/categorias/editar', id]);
  }

  excluir(id: number) {
    if (confirm('Deseja excluir esta categoria?')) {
      this.categorias = this.categorias.filter((c) => c.id !== id);

      this.categoriasFiltradas = [...this.categorias];

      alert('Categoria excluída (simulação).');
    }
  }
}
