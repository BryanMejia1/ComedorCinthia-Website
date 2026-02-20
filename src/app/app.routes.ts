import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: 'menu' },

  { path: 'menu', loadComponent: () => import('./features/menu/menu').then(m => m.Menu) },
  { path: 'producto/:id', loadComponent: () => import('./features/product/product').then(m => m.Product) },
  { path: 'carrito', loadComponent: () => import('./features/cart/cart').then(m => m.Cart) },
  { path: 'checkout', loadComponent: () => import('./features/checkout/checkout').then(m => m.Checkout) },
  { path: 'info', loadComponent: () => import('./features/info/info').then(m => m.Info) },
  { path: 'pedido-enviado', loadComponent: () => import('./features/order-success/order-success').then(m => m.OrderSuccess) },

  { path: '**', redirectTo: 'menu' },
];
