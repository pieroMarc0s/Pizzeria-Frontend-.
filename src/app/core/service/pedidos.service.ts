// src/app/core/service/pedidos.service.ts
import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';

export type EstadoPedido = 'Pendiente' | 'Listo' | 'Recogido';
export type EstadoReserva = 'Pendiente' | 'Aceptado' | 'Ocupado' | 'Concluido';

export interface PedidoItem {
  nombre: string;
  cantidad: number;
  precio: number;
  subtotal: number;
}

export interface PedidoTicket {
  id: number;
  creadoEn: string;   // ISO string
  total: number;
  estado: EstadoPedido;
  items: PedidoItem[];

  // 👇 a qué cliente pertenece (o null si se hizo sin sesión)
  clienteId: number | null;
}

export interface ReservaTicket {
  id: number;
  creadoEn: string;   // cuándo se registró
  fecha: string;      // fecha reserva (YYYY-MM-DD)
  hora: string;       // hora reserva (HH:mm)
  nombre: string;
  telefono: string;
  correo?: string | null;
  personas: number;
  tipoReserva: string;
  comentarios?: string | null;
  estado: EstadoReserva;

  // 👇 a qué cliente pertenece (o null si se hizo sin sesión)
  clienteId: number | null;
}

interface RegistroReservaPayload {
  nombre: string;
  telefono: string;
  correo?: string | null;
  fecha: string;
  hora: string;
  personas: number;
  tipoReserva: string;
  comentarios?: string | null;
}

const STORAGE_PEDIDOS_KEY = 'pp_pedidos';
const STORAGE_RESERVAS_KEY = 'pp_reservas';

@Injectable({
  providedIn: 'root',
})
export class PedidosService {
  private pedidos: PedidoTicket[] = [];
  private reservas: ReservaTicket[] = [];

  constructor(private authService: AuthService) {
    this.cargarDesdeStorage();
  }

  // -------------------------
  // PERSISTENCIA LOCAL
  // -------------------------
  private cargarDesdeStorage(): void {
    try {
      const pedidosRaw = localStorage.getItem(STORAGE_PEDIDOS_KEY);
      const reservasRaw = localStorage.getItem(STORAGE_RESERVAS_KEY);

      this.pedidos = pedidosRaw ? JSON.parse(pedidosRaw) : [];
      this.reservas = reservasRaw ? JSON.parse(reservasRaw) : [];

      console.log('[PedidosService] Cargado de storage', {
        pedidos: this.pedidos,
        reservas: this.reservas,
      });
    } catch (err) {
      console.error('Error cargando pedidos/reservas de localStorage', err);
      this.pedidos = [];
      this.reservas = [];
    }
  }

  private guardarEnStorage(): void {
    localStorage.setItem(STORAGE_PEDIDOS_KEY, JSON.stringify(this.pedidos));
    localStorage.setItem(STORAGE_RESERVAS_KEY, JSON.stringify(this.reservas));
    console.log('[PedidosService] Guardado en storage', {
      pedidos: this.pedidos,
      reservas: this.reservas,
    });
  }

  private generarNuevoId(lista: { id: number }[]): number {
    if (lista.length === 0) return 1;
    const max = Math.max(...lista.map((x) => x.id));
    return max + 1;
  }

  // -------------------------
  // PEDIDOS (CARRITO)
  // -------------------------

  registrarPedido(total: number, items: any[]): PedidoTicket {
    const detalle: PedidoItem[] = items.map((it: any) => {
      const cantidad = it.cantidad ?? it.qty ?? 1;
      const precio = it.precio ?? it.price ?? 0;

      return {
        nombre: it.nombre ?? it.name ?? 'Producto',
        cantidad,
        precio,
        subtotal: cantidad * precio,
      };
    });

    // 👇 obtenemos el cliente logueado (si hay)
    const cliente = this.authService.getClienteActual();

    const nuevo: PedidoTicket = {
      id: this.generarNuevoId(this.pedidos),
      creadoEn: new Date().toISOString(),
      total,
      estado: 'Pendiente',
      items: detalle,
      clienteId: cliente ? cliente.id : null,
    };

    this.pedidos.push(nuevo);
    this.guardarEnStorage();

    console.log('[PedidosService] registrarPedido', nuevo);
    return nuevo;
  }

  /**
   * Para el cliente: solo devuelve sus pedidos.
   * Si NO hay sesión, devuelve [].
   * Si paraAdmin = true, devuelve todos.
   */
  obtenerPedidos(paraAdmin: boolean = false): PedidoTicket[] {
    if (paraAdmin) {
      return [...this.pedidos];
    }

    const cliente = this.authService.getClienteActual();
    if (!cliente) {
      // no logueado => lista vacía
      return [];
    }

    return this.pedidos.filter((p) => p.clienteId === cliente.id);
  }

  obtenerPedidoPorId(id: number): PedidoTicket | undefined {
    return this.pedidos.find((p) => p.id === id);
  }

  actualizarEstadoPedido(id: number, estado: EstadoPedido): void {
    console.log('[PedidosService] actualizarEstadoPedido', { id, estado });
    const pedido = this.pedidos.find((p) => p.id === id);
    if (pedido) {
      pedido.estado = estado;
      this.guardarEnStorage();
    }
  }

  // -------------------------
  // RESERVAS
  // -------------------------

  registrarReserva(datos: RegistroReservaPayload): ReservaTicket {
    const cliente = this.authService.getClienteActual();

    const nueva: ReservaTicket = {
      id: this.generarNuevoId(this.reservas),
      creadoEn: new Date().toISOString(),
      fecha: datos.fecha,
      hora: datos.hora,
      nombre: datos.nombre,
      telefono: datos.telefono,
      correo: datos.correo ?? null,
      personas: datos.personas,
      tipoReserva: datos.tipoReserva,
      comentarios: datos.comentarios ?? null,
      estado: 'Pendiente',
      clienteId: cliente ? cliente.id : null,
    };

    this.reservas.push(nueva);
    this.guardarEnStorage();
    console.log('[PedidosService] registrarReserva', nueva);
    return nueva;
  }

  /**
   * Para el cliente: solo devuelve sus reservas.
   * Si NO hay sesión, devuelve [].
   * Si paraAdmin = true, devuelve todas.
   */
  obtenerReservas(paraAdmin: boolean = false): ReservaTicket[] {
    if (paraAdmin) {
      return [...this.reservas];
    }

    const cliente = this.authService.getClienteActual();
    if (!cliente) {
      // no logueado => lista vacía
      return [];
    }

    return this.reservas.filter((r) => r.clienteId === cliente.id);
  }

  obtenerReservaPorId(id: number): ReservaTicket | undefined {
    return this.reservas.find((r) => r.id === id);
  }

  actualizarEstadoReserva(id: number, estado: EstadoReserva): void {
    console.log('[PedidosService] actualizarEstadoReserva', { id, estado });

    const reserva = this.reservas.find((r) => r.id === id);
    if (reserva) {
      reserva.estado = estado;
      this.guardarEnStorage();
      console.log('[PedidosService] reserva actualizada:', reserva);
    } else {
      console.warn('[PedidosService] reserva no encontrada para id', id);
    }
  }

  limpiarTodo(): void {
    this.pedidos = [];
    this.reservas = [];
    this.guardarEnStorage();
  }
}
