import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Navbar } from '../../../components/navbar/navbar';

@Component({
  selector: 'app-cat-inclusao',
  imports: [CommonModule, FormsModule, Navbar],
  templateUrl: './cat-inclusao.html',
  styleUrl: './cat-inclusao.css',
})
export class CatInclusao {
  alterado = false;

  categoria = {
    name: '',
    image: '',
  };

  constructor(private router: Router) {}

  salvar() {
    alert('Categoria cadastrada com sucesso! (Simulação)');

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
