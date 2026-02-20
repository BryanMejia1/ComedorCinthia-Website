import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Products } from '../../core/services/products';
import { CartService } from '../../core/services/cart';
import { ToastService } from '../../core/services/toast';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './product.html',
  styleUrls: ['./product.scss'],
})
export class Product {
  private route = inject(ActivatedRoute);
  private products = inject(Products);
  private cart = inject(CartService);
  private toast = inject(ToastService);

  qty = 1;

  id = this.route.snapshot.paramMap.get('id')!;
  product = this.products.getById(this.id);

  add() {
    if (!this.product) return;

    for (let i = 0; i < this.qty; i++) {
      this.cart.add(this.product);
    }

    this.toast.show(`Agregado: ${this.product.name}`);
  }
}