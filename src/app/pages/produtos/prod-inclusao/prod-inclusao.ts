import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Navbar } from '../../../components/navbar/navbar';

@Component({
  selector: 'app-prod-inclusao',
  imports: [CommonModule, FormsModule, Navbar],
  templateUrl: './prod-inclusao.html',
  styleUrl: './prod-inclusao.css',
})
export class ProdInclusao {
  alterado = false;

  produto = {
    title: '',
    price: 0,
    description: '',
    category: {
      id: 1,
      name: '',
    },
    images: [''],
  };

  constructor(private router: Router) {}

  salvar() {
    alert('Produto cadastrado com sucesso! (Simulação)');

    this.alterado = false;

    this.router.navigate(['/produtos']);
  }

  cancelar() {
    this.router.navigate(['/produtos']);
  }

  canDeactivate(): boolean {
    if (!this.alterado) {
      return true;
    }

    return confirm('Existem alterações não salvas. Deseja realmente sair?');
  }
}
