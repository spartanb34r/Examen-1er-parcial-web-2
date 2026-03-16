import { Component, computed, signal } from '@angular/core';
import { Producto } from '../../models/producto.model';
import { ProductService } from '../../services/productos.service';
import { CarritoService } from '../../services/carrito.service';
import { ProductCard } from '../product-card/product-card';


@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [ProductCard],
  templateUrl: './catalogo.html',
  styleUrls: ['./catalogo.css'],
})
export class Catalogo {
  products = signal<Producto[]>([]);
  inStockCount = computed(() => this.products().filter(p => p.inStock).length);

  constructor(
    private productsService: ProductService,
    private carritoService: CarritoService
  ) {
    this.productsService.getAll().subscribe({
      next: (data) => this.products.set(data),
      error: (err) => console.error('Error cargando XML:', err),
    });
  }

  agregar(producto: Producto) {
    this.carritoService.agregar(producto);
  }
}
