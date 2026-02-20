import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart';

@Component({
  selector: 'app-order-success',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './order-success.html',
  styleUrls: ['./order-success.scss'],
})
export class OrderSuccess {
  cart = inject(CartService);

  ok = sessionStorage.getItem('order_sent') === '1';

  clear() {
    this.cart.clear();
    sessionStorage.removeItem('order_sent');
  }
}