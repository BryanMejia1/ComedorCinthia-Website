import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../models/product.model';
import { map } from 'rxjs/operators';

export interface CartItem {
  product: Product;
  qty: number;
}

const KEY = 'comedor_cart_v1';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly state$ = new BehaviorSubject<CartItem[]>(this.load());
  cart$ = this.state$.asObservable();

  count$ = this.cart$.pipe(
  map(items => items.reduce((sum, x) => sum + x.qty, 0))
  );

  get items(): CartItem[] {
    return this.state$.value;
  }

  add(product: Product) {
    const cart = [...this.state$.value];
    const i = cart.findIndex(x => x.product.id === product.id);

    if (i >= 0) cart[i] = { ...cart[i], qty: cart[i].qty + 1 };
    else cart.push({ product, qty: 1 });

    this.save(cart);
  }

  remove(productId: string) {
    this.save(this.state$.value.filter(x => x.product.id !== productId));
  }

  setQty(productId: string, qty: number) {
    const q = Math.max(1, Math.floor(qty || 1));
    const cart = this.state$.value.map(x =>
      x.product.id === productId ? { ...x, qty: q } : x
    );
    this.save(cart);
  }

  clear() {
    this.save([]);
  }

  subtotal(): number {
    return this.state$.value.reduce((s, x) => s + x.product.price * x.qty, 0);
  }

  count(): number {
    return this.state$.value.reduce((s, x) => s + x.qty, 0);
  }

  private save(cart: CartItem[]) {
    localStorage.setItem(KEY, JSON.stringify(cart));
    this.state$.next(cart);
  }

  private load(): CartItem[] {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); }
    catch { return []; }
  }
}

