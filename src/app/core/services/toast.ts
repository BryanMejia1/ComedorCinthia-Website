import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ToastService {
  message = signal('');
  visible = signal(false);

  show(msg: string) {
    this.message.set(msg);
    this.visible.set(true);

    window.clearTimeout((this as any)._t);
    (this as any)._t = window.setTimeout(() => this.visible.set(false), 1800);
  }
}