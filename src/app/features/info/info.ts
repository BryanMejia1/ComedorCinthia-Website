import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-info',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './info.html',
  styleUrls: ['./info.scss'],
})
export class Info {
  // ✅ Cambia estos datos luego
  name = 'Comedor Cinthia';
  whatsapp = '50494456230'; // sin +, sin espacios
  address = 'Tu dirección aquí (colonia, calle, referencia)';
  hours = [
    { day: 'Lunes a Viernes', time: '7:00 AM – 4:00 PM' },
    { day: 'Sábado', time: '8:00 AM – 2:00 PM' },
    { day: 'Domingo', time: 'Cerrado' },
  ];

  payments = ['Efectivo', 'Transferencia'];

  whatsappLink() {
    const msg = `Hola, vengo desde la web de ${this.name}. Quiero hacer un pedido 😊`;
    return `https://wa.me/${this.whatsapp}?text=${encodeURIComponent(msg)}`;
  }

  safeMapUrl: SafeResourceUrl;

constructor(private sanitizer: DomSanitizer) {
  const url =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d310.47056665325937!2d-87.65331485648133!3d13.623060387700168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f6553b8ed210865%3A0xf9ee7a9a487454a2!2sComedor%20Cinthia!5e0!3m2!1ses-419!2shn!4v1771618541784!5m2!1ses-419!2shn';

  this.safeMapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
}
}
