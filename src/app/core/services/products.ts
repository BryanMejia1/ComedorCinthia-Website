import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../models/product.model';

const MOCK_PRODUCTS: Product[] = [
  { id: '1', name: 'Estofado de res', description: 'Suaves cortes de res cocinados lentamente hasta alcanzar una textura tierna y jugosa, acompañados de papas, zanahorias y una mezcla de especias cuidadosamente seleccionadas. Nuestro estofado se prepara a fuego lento para intensificar su sabor, logrando un caldo espeso y reconfortante que evoca la auténtica cocina casera. Un plato cálido, abundante y lleno de tradición en cada cucharada.', price: 110, category: 'Viernes', available: true, imageUrl: 'https://mandolina.co/wp-content/uploads/2023/07/estofado-de-res-1200x900.png' },
  { id: '2', name: 'Gallina india rellena', description: 'Gallina india seleccionada y sazonada con especias tradicionales, cocinada lentamente para conservar su sabor auténtico y su textura firme. Rellena con una mezcla especial de ingredientes caseros que realzan su aroma y profundidad, esta receta ofrece una experiencia intensa y reconfortante, digna de las celebraciones más especiales. Un platillo lleno de tradición, carácter y sabor hondureño en cada porción.', price: 120, category: 'Viernes', available: true, imageUrl: 'https://www.recetashonduras.com/base/stock/Recipe/gallina-rellena/gallina-rellena_web.jpg.webp' },
  { id: '3', name: 'Shapsuey', description: 'Salteado oriental preparado con tiernos trozos de carne y una fresca combinación de vegetales crujientes como repollo, zanahoria y brotes de soya, cocinados al punto perfecto en una salsa ligera y aromática. Un platillo lleno de color, textura y sabor equilibrado, ideal para quienes disfrutan de una experiencia diferente y deliciosa en cada bocado.', price: 70, category: 'Viernes', available: true, imageUrl: 'https://comemascarnedecerdo.co/wp-content/uploads/2024/04/chop-suey-mixto-de-pollo-y-cerdo-banner-1536x808-1-2.jpg' },
  { id: '4', name: 'Pollo frito', description: 'Plato fuerte + bebida.', price: 110, category: 'Viernes', available: true, imageUrl: 'https://maheso.com/wp-content/uploads/pollo-frito.jpg' },
  { id: '5', name: 'Carne asada', description: 'Plato fuerte + bebida.', price: 110, category: 'Viernes', available: true, imageUrl: 'https://super-del-corral.myshopify.com/cdn/shop/articles/219510Mesa_de_trabajo_2_1170x.jpg?v=1594671968' },
  { id: '6', name: 'Chuleta', description: 'Plato fuerte + bebida.', price: 110, category: 'Viernes', available: true, imageUrl: 'https://comedera.com/wp-content/uploads/sites/9/2023/09/shutterstock_2175078831.jpg' },
  { id: '7', name: 'Alitas Picanste & BBQ', description: 'Plato fuerte + bebida.', price: 130, category: 'Viernes', available: true, imageUrl: 'https://conave.org/wp-content/uploads/2019/07/Alitas-de-pollo-BBQ.jpg' },
  { id: '8', name: 'Hamburguesas', description: 'Plato fuerte + bebida.', price: 100, category: 'Viernes', available: true, imageUrl: 'https://www.clarin.com/img/2021/06/17/LC25eDtCT_1200x630__1.jpg' },
];

@Injectable({
  providedIn: 'root',
})
export class Products {
  private readonly products$ = new BehaviorSubject<Product[]>(MOCK_PRODUCTS);

  getProducts() {
    return this.products$.asObservable();
  }

  getById(id: string) {
    return this.products$.value.find(p => p.id === id);
  }
}
