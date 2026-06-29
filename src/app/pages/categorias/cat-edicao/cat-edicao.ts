import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Categoria } from '../../../services/categoria';
import { Navbar } from '../../../components/navbar/navbar';

@Component({
  selector: 'app-cat-edicao',
  imports: [FormsModule, CommonModule, Navbar],
  templateUrl: './cat-edicao.html',
  styleUrl: './cat-edicao.css',
})
export class CatEdicao implements OnInit {
  alterado = false;

  categoria: any = {
    id: 0,
    name: '',
    image: '',
  };

  constructor(
    private service: Categoria,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.service.getCategoria(id).subscribe({
      next: (categoria) => {
        this.categoria = categoria;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        alert('Categoria não encontrada.');
      },
    });
  }

  salvar() {
    alert('Categoria atualizada com sucesso! (Simulação)');
    this.alterado = false;
    this.router.navigate(['/categorias']);
  }

  cancelar() {
    this.router.navigate(['/categorias']);
  }

  canDeactivate(): boolean {
    if (!this.alterado) {
      return true;
    }
    return confirm('Existem alterações não salvas. Deseja realmente sair?');
  }
}
