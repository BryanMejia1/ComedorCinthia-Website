import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';

import { Products } from '../../core/services/products';
import { CartService } from '../../core/services/cart';
import { ToastService } from '../../core/services/toast';
import { Product, Category } from '../../core/models/product.model';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './menu.html',
  styleUrls: ['./menu.scss'],
})
export class Menu {
  private productsService = inject(Products);
  private cart = inject(CartService);
  private toast = inject(ToastService);

  // filtros
  q = signal('');
  cat = signal<Category | 'Todos'>('Todos');
  categories: (Category | 'Todos')[] = ['Todos','Domingo','Lunes','Martes','Miercoles','Jueves', 'Viernes', 'Sabado'];

  // ✅ Pasamos productos$ a signal
  products = toSignal(this.productsService.getProducts(), { initialValue: [] as Product[] });

  // ✅ Filtro reactivo (se actualiza cada tecla)
  filtered = computed(() => {
  const query = this.norm(this.q());
  const category = this.cat();

  return this.products().filter(p => {
    const text = this.norm(`${p.name} ${p.description}`);
    const matchQ = !query || text.includes(query);
    const matchC = category === 'Todos' || p.category === category;
    return matchQ && matchC;
   });
  });

  setQuery(val: string) {
  this.q.set(val ?? '');
  }

  setCat(c: Category | 'Todos') {
    this.cat.set(c);
  }

  add(p: Product) {
    this.cart.add(p);
    this.toast.show(`Agregado: ${p.name}`);
  }

  private norm(s: string) {
  return (s || '')
    .toLowerCase()
    .normalize('NFD')                // separa acentos
    .replace(/[\u0300-\u036f]/g, '') // elimina acentos
    .replace(/\s+/g, ' ')            // espacios dobles -> uno
    .trim();
  }
}