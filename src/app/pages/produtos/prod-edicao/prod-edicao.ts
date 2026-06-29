import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Produto } from '../../../services/produto';
import { Navbar } from '../../../components/navbar/navbar';

@Component({
  selector: 'app-prod-edicao',
  imports: [CommonModule, FormsModule, Navbar],
  templateUrl: './prod-edicao.html',
  styleUrl: './prod-edicao.css',
})
export class ProdEdicao implements OnInit {
  alterado = false;

  produto: any = {
    id: 0,
    title: '',
    price: 0,
    description: '',
    category: {
      id: 1,
      name: '',
    },
    images: [''],
  };

  constructor(
    private service: Produto,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    //console.log('ID recebido:', id);

    this.service.getProduto(id).subscribe({
      next: (produto) => {
        this.produto = produto;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        alert('Produto não encontrado.');
      },
    });
  }

  salvar() {
    alert('Produto atualizado com sucesso! (Simulação)');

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
