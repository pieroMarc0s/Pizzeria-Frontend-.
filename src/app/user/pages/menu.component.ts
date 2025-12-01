// src/app/user/pages/menu.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductoService } from '../../core/service/producto.service';
import { Producto } from '../../core/models/producto.model';
import { CartService } from '../../core/service/cart.service';
import { CartItem } from '../../core/models/cart-item.model';
import { PedidosService } from '../../core/service/pedidos.service';
import { Router } from '@angular/router';
import { AuthService } from '../../core/service/auth.service';
import Swal from 'sweetalert2';

@Component({
  standalone: true,
  selector: 'app-menu',
  imports: [CommonModule],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})
export class MenuComponent implements OnInit {
  // Tabs fijos
  categorias: string[] = ['Todos', 'Pizzas', 'Promos', 'Extras', 'Bebidas'];
  categoriaSeleccionada = 'Todos';

  productos: Producto[] = [];
  productosFiltrados: Producto[] = [];

  loading = false;
  error = '';

  // ===== Carrito =====
  cartItems: CartItem[] = [];
  total = 0;
  mensajeCompra = '';

  constructor(
    private productoService: ProductoService,
    private cartService: CartService,
    private pedidosService: PedidosService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarProductos();

    // Suscribimos el carrito
    this.cartService.items$.subscribe(items => {
      this.cartItems = items;
      this.total = this.cartService.getTotal();
    });
  }

  // ===== Productos / categorías =====

  cargarProductos(): void {
    this.loading = true;
    this.error = '';

    this.productoService.getAll().subscribe({
      next: productos => {
        this.productos = productos.filter(p => p.activo !== false);
        this.aplicarFiltro(this.categoriaSeleccionada);
        this.loading = false;
      },
      error: err => {
        console.error(err);
        this.error = 'No se pudo cargar el menú. Intenta más tarde.';
        this.loading = false;
      }
    });
  }

  aplicarFiltro(tab: string): void {
    this.categoriaSeleccionada = tab;

    if (tab === 'Todos') {
      this.productosFiltrados = this.productos;
      return;
    }

    this.productosFiltrados = this.productos.filter(
      p => this.normalizarCategoria(p.categoria?.nombre) === tab
    );
  }

  private normalizarCategoria(nombre?: string): string {
    if (!nombre) return 'Otros';

    const n = nombre.trim().toLowerCase();

    if (n.includes('pizz')) {
      return 'Pizzas';
    }

    if (n.includes('promo')) {
      return 'Promos';
    }

    if (
      n.includes('extra') ||
      n.includes('ensalada') ||
      n.includes('pan') ||
      n.includes('salsa')
    ) {
      return 'Extras';
    }

    if (
      n.includes('gaseosa') ||
      n.includes('bebida') ||
      n.includes('jugo') ||
      n.includes('refresco')
    ) {
      return 'Bebidas';
    }

    if (
      nombre === 'Pizzas' ||
      nombre === 'Promos' ||
      nombre === 'Extras' ||
      nombre === 'Bebidas'
    ) {
      return nombre;
    }

    return 'Otros';
  }

  // ===== Carrito: acciones =====

  agregarAlPedido(p: Producto): void {
    this.cartService.addProduct(p);
    this.mensajeCompra = '';
  }

  increaseQuantity(item: CartItem): void {
    this.cartService.increaseQuantity(item.productoId);
  }

  decreaseQuantity(item: CartItem): void {
    this.cartService.decreaseQuantity(item.productoId);
  }

  removeItem(item: CartItem): void {
    this.cartService.removeItem(item.productoId);
  }

  clearCart(): void {
    this.cartService.clearCart();
    this.mensajeCompra = '';
  }

  confirmarCompra(): void {
    // 🔒 1. Verificar si el cliente está logueado
    if (!this.authService.isLoggedIn()) {
      Swal.fire({
        icon: 'info',
        title: 'Inicia sesión para confirmar tu pedido',
        text: 'Debes iniciar sesión o crear una cuenta para generar tu ticket.',
        confirmButtonText: 'Ir a iniciar sesión'
      }).then(() => {
        this.router.navigate(['/login']);
      });
      return; // ⛔ No seguimos, NO se genera el ticket
    }

    // 2. Tomamos el snapshot actual del carrito
    const items = this.cartService.getSnapshot();

    if (!items.length) {
      Swal.fire({
        icon: 'info',
        title: 'Tu carrito está vacío',
        text: 'Agrega algo al carrito antes de confirmar el pedido.'
      });
      return;
    }

    // Recalculamos el total por si acaso
    const total = this.cartService.getTotal();

    // 3. Registramos el ticket en el servicio de pedidos, guardando detalle
    const ticket = this.pedidosService.registrarPedido(total, items);
    const ticketNumero = ticket.id.toString().padStart(4, '0');

    // 4. Armamos el HTML de la "boletita"
    const itemsHtml = items
      .map(
        item => `
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <span>${item.cantidad} x ${item.nombre}</span>
          <span>S/ ${(item.precio * item.cantidad).toFixed(2)}</span>
        </div>
      `
      )
      .join('');

    // 5. Mensaje emergente bonito con SweetAlert2
    Swal.fire({
      icon: 'success',
      title: 'Pedido confirmado exitosamente',
      html: `
      <p>Tu ticket <strong>#${ticketNumero}</strong> fue creado correctamente.</p>
      <hr />
      <div style="text-align:left;font-size:0.9rem;">
        ${itemsHtml}
        <hr />
        <div style="display:flex;justify-content:space-between;font-weight:bold;margin-top:4px;">
          <span>Total</span>
          <span>S/ ${total.toFixed(2)}</span>
        </div>
      </div>
    `,
      confirmButtonText: 'OK'
    });

    // 6. Mensaje en el componente (si lo muestras en el HTML)
    this.mensajeCompra =
      `Tu ticket #${ticketNumero} fue creado correctamente. ` +
      'Puedes verlo y seguir su estado en la sección "Mis pedidos".';

    // 7. Vaciar carrito
    this.cartService.clearCart();
  }
}
