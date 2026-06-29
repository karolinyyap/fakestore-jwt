import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { authGuard } from './guards/auth-guard';
import { ProdListagem } from './pages/produtos/prod-listagem/prod-listagem';
import { ProdInclusao } from './pages/produtos/prod-inclusao/prod-inclusao';
import { ProdEdicao } from './pages/produtos/prod-edicao/prod-edicao';
import { canDeactivateGuard } from './guards/can-deactivate-guard';
import { CatListagem } from './pages/categorias/cat-listagem/cat-listagem';
import { CatInclusao } from './pages/categorias/cat-inclusao/cat-inclusao';
import { CatEdicao } from './pages/categorias/cat-edicao/cat-edicao';
import { Home } from './pages/home/home';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'home', component: Home, canActivate: [authGuard] },
  { path: 'produtos', component: ProdListagem, canActivate: [authGuard] },
  {
    path: 'produtos/incluir',
    component: ProdInclusao,
    canActivate: [authGuard],
    canDeactivate: [canDeactivateGuard],
  },
  {
    path: 'produtos/editar/:id',
    component: ProdEdicao,
    canActivate: [authGuard],
    canDeactivate: [canDeactivateGuard],
  },
  { path: 'categorias', component: CatListagem, canActivate: [authGuard] },
  {
    path: 'categorias/incluir',
    component: CatInclusao,
    canActivate: [authGuard],
    canDeactivate: [canDeactivateGuard],
  },
  {
    path: 'categorias/editar/:id',
    component: CatEdicao,
    canActivate: [authGuard],
    canDeactivate: [canDeactivateGuard],
  },
];
