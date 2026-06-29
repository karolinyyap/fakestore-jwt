import { Categoria } from './Categoria';

export class Produto {
  id?: number;
  title: string = '';
  price: number = 0;
  description: string = '';
  images: string[] = [];
  category: Categoria = new Categoria();
}
