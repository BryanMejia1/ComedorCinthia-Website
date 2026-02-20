import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart';

type ServiceType = 'Recoger' | 'Delivery' | 'Comer en local';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './checkout.html',
  styleUrls: ['./checkout.scss'],
})
export class Checkout {

  private router = inject(Router);

  cart = inject(CartService);

  // ✅ Cambia este número por el real (sin +, sin espacios). Ej: 50499998888
  private readonly WHATSAPP_NUMBER = '50494456230';

  name = '';
  phone = '';
  service: ServiceType = 'Recoger';
  address = '';
  time = '';
  notes = '';

  types: ServiceType[] = ['Recoger', 'Delivery', 'Comer en local'];

  openWhatsApp() {
    if (this.cart.items.length === 0) {
      alert('Tu carrito está vacío.');
      return;
    }
    if (!this.name.trim() || !this.phone.trim()) {
      alert('Completa tu nombre y teléfono.');
      return;
    }
    if (this.service === 'Delivery' && !this.address.trim()) {
      alert('Para delivery, escribe la dirección.');
      return;
    }

    const msg = this.buildMessage();
    const url = `https://wa.me/${this.WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');

    sessionStorage.setItem('order_sent', '1');
    this.router.navigateByUrl('/pedido-enviado');
  }

  private buildMessage() {
    const lines: string[] = [];
    lines.push('🍽️ *Nuevo pedido - Comedor Cinthia*');
    lines.push('');
    lines.push(`👤 Nombre: ${this.name || '—'}`);
    lines.push(`📞 Teléfono: ${this.phone || '—'}`);
    lines.push(`🚚 Servicio: ${this.service}`);
    if (this.time.trim()) lines.push(`⏰ Hora aprox: ${this.time.trim()}`);
    if (this.service === 'Delivery') lines.push(`📍 Dirección: ${this.address || '—'}`);
    if (this.notes.trim()) lines.push(`📝 Notas: ${this.notes.trim()}`);
    lines.push('');
    lines.push('*Detalle:*');

    for (const x of this.cart.items) {
      const total = x.qty * x.product.price;
      lines.push(`- ${x.qty} × ${x.product.name} = L ${total}`);
    }

    lines.push('');
    lines.push(`💰 *Total:* L ${this.cart.subtotal()}`);
    return lines.join('\n');
  }
}
