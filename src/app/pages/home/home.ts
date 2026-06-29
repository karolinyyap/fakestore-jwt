import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';

@Component({
  selector: 'app-home',
  imports: [Navbar],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  constructor(private router: Router) {}

  produtos() {
    this.router.navigate(['/produtos']);
  }

  categorias() {
    this.router.navigate(['/categorias']);
  }
}
