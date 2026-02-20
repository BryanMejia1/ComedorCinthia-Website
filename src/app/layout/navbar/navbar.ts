import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../core/services/cart';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss'],
})

export class Navbar {
  private cart = inject(CartService);
  count$ = this.cart.count$;

  isOpen = signal(false);

  toggle() {
    this.isOpen.update(v => !v);
  }
}