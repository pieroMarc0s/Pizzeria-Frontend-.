import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  PedidosService,
  PedidoTicket,
  ReservaTicket
} from '../../core/service/pedidos.service';

@Component({
  standalone: true,
  selector: 'app-user-pedidos',
  imports: [CommonModule],
  template: `
    <section class="pedidos-container">
      <h2>Mis pedidos y reservas</h2>
      <p class="subtitle">
        Aquí puedes ver el estado de tus pedidos para recoger en local y tus reservas de mesa.
      </p>

      <!-- Tabs -->
      <div class="tabs">
        <button
          type="button"
          [class.active]="tab === 'pedidos'"
          (click)="cambiarTab('pedidos')"
        >
          Pedidos
        </button>
        <button
          type="button"
          [class.active]="tab === 'reservas'"
          (click)="cambiarTab('reservas')"
        >
          Reservas
        </button>
      </div>

      <!-- Lista de pedidos -->
      <ng-container *ngIf="tab === 'pedidos'">
        <p *ngIf="!pedidos.length" class="empty">
          Aún no tienes pedidos registrados. Haz tu pedido desde el menú 😊
        </p>

        <ul *ngIf="pedidos.length" class="ticket-list">
          <li *ngFor="let p of pedidos" class="ticket-card">
            <div class="ticket-card__header">
              <span class="ticket-id">Ticket #{{ p.id | number : '4.0' }}</span>
              <span class="ticket-status">{{ p.estado }}</span>
            </div>
            <div class="ticket-card__meta">
              <span>{{ p.creadoEn | date : 'short' }}</span>
              <span>Total: S/ {{ p.total | number : '1.2-2' }}</span>
            </div>
            <button
              type="button"
              class="btn-detalle"
              (click)="abrirDetallePedido(p)"
            >
              Ver detalle
            </button>
          </li>
        </ul>
      </ng-container>

      <!-- Lista de reservas -->
      <ng-container *ngIf="tab === 'reservas'">
        <p *ngIf="!reservas.length" class="empty">
          Aún no tienes reservas registradas.
        </p>

        <ul *ngIf="reservas.length" class="ticket-list">
          <li *ngFor="let r of reservas" class="ticket-card">
            <div class="ticket-card__header">
              <span class="ticket-id">Reserva #{{ r.id | number : '4.0' }}</span>
              <span class="ticket-status">{{ r.estado }}</span>
            </div>
            <div class="ticket-card__meta">
              <span>{{ r.fecha }} - {{ r.hora }}</span>
              <span>{{ r.personas }} persona{{ r.personas > 1 ? 's' : '' }}</span>
            </div>
            <div class="ticket-card__meta">
              <span>{{ r.nombre }}</span>
              <span>{{ r.telefono }}</span>
            </div>
            <div class="ticket-card__meta">
              <span>Tipo: {{ r.tipoReserva }}</span>
            </div>
            <button
              type="button"
              class="btn-detalle"
              (click)="abrirDetalleReserva(r)"
            >
              Ver detalle
            </button>
          </li>
        </ul>
      </ng-container>

      <!-- Ventana emergente tipo boleta para PEDIDO -->
      <div class="detalle-overlay" *ngIf="pedidoSeleccionado">
        <div class="detalle-modal">
          <h3>
            Detalle del ticket #{{ pedidoSeleccionado!.id | number : '4.0' }}
          </h3>
          <p class="detalle-fecha">
            {{ pedidoSeleccionado!.creadoEn | date : 'short' }}
          </p>

          <ul class="detalle-lista">
            <li
              *ngFor="let item of pedidoSeleccionado!.items"
              class="detalle-item"
            >
              <span>{{ item.cantidad }} x {{ item.nombre }}</span>
              <span>
                S/ {{ (item.precio * item.cantidad) | number : '1.2-2' }}
              </span>
            </li>
          </ul>

          <div class="detalle-total">
            <span>Total</span>
            <span>S/ {{ pedidoSeleccionado!.total | number : '1.2-2' }}</span>
          </div>

          <button type="button" class="btn-cerrar" (click)="cerrarDetallePedido()">
            OK
          </button>
        </div>
      </div>

      <!-- Ventana emergente tipo boleta para RESERVA -->
      <div class="detalle-overlay" *ngIf="reservaSeleccionada">
        <div class="detalle-modal">
          <h3>
            Detalle de la reserva #{{ reservaSeleccionada!.id | number : '4.0' }}
          </h3>
          <p class="detalle-fecha">
            {{ reservaSeleccionada!.fecha }} — {{ reservaSeleccionada!.hora }}
          </p>

          <ul class="detalle-lista">
            <li class="detalle-item">
              <span>Nombre</span>
              <span>{{ reservaSeleccionada!.nombre }}</span>
            </li>
            <li class="detalle-item">
              <span>Teléfono</span>
              <span>{{ reservaSeleccionada!.telefono }}</span>
            </li>
            <li class="detalle-item" *ngIf="reservaSeleccionada!.correo">
              <span>Correo</span>
              <span>{{ reservaSeleccionada!.correo }}</span>
            </li>
            <li class="detalle-item">
              <span>Personas</span>
              <span>{{ reservaSeleccionada!.personas }}</span>
            </li>
            <li class="detalle-item">
              <span>Tipo de reserva</span>
              <span>{{ reservaSeleccionada!.tipoReserva }}</span>
            </li>
            <li class="detalle-item">
              <span>Estado</span>
              <span>{{ reservaSeleccionada!.estado }}</span>
            </li>
          </ul>

          <div *ngIf="reservaSeleccionada!.comentarios" class="detalle-comentarios">
            <strong>Comentarios adicionales:</strong>
            <p>{{ reservaSeleccionada!.comentarios }}</p>
          </div>

          <button
            type="button"
            class="btn-cerrar"
            (click)="cerrarDetalleReserva()"
          >
            OK
          </button>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .pedidos-container {
        max-width: 800px;
        margin: 2rem auto;
        padding: 1.5rem;
      }

      .subtitle {
        color: #666;
        margin-bottom: 1.5rem;
      }

      .tabs {
        display: flex;
        gap: 0.5rem;
        margin-bottom: 1.5rem;
      }

      .tabs button {
        flex: 1;
        padding: 0.5rem 0.75rem;
        border-radius: 999px;
        border: 1px solid #ddd;
        background: #f7f7f7;
        cursor: pointer;
        font-weight: 500;
      }

      .tabs button.active {
        background: #e53935;
        color: #fff;
        border-color: #e53935;
      }

      .empty {
        text-align: center;
        color: #777;
        margin-top: 1.5rem;
      }

      .ticket-list {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: 0.75rem;
      }

      .ticket-card {
        border-radius: 0.75rem;
        border: 1px solid #eee;
        padding: 0.75rem 1rem;
        background: #fff;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
      }

      .ticket-card__header {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .ticket-id {
        font-weight: 600;
      }

      .ticket-status {
        font-size: 0.85rem;
        padding: 0.15rem 0.5rem;
        border-radius: 999px;
        background: #ffe0b2;
      }

      .ticket-card__meta {
        display: flex;
        justify-content: space-between;
        font-size: 0.9rem;
        color: #555;
      }

      .btn-detalle {
        align-self: flex-end;
        margin-top: 0.5rem;
        padding: 0.35rem 0.9rem;
        border-radius: 999px;
        border: none;
        background: #e53935;
        color: #fff;
        font-size: 0.85rem;
        cursor: pointer;
      }

      .detalle-overlay {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.4);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
      }

      .detalle-modal {
        background: #fffef7;
        border-radius: 0.75rem;
        padding: 1.25rem 1.5rem;
        width: 100%;
        max-width: 360px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
      }

      .detalle-modal h3 {
        margin: 0;
        margin-bottom: 0.25rem;
      }

      .detalle-fecha {
        margin: 0;
        margin-bottom: 0.75rem;
        font-size: 0.85rem;
        color: #666;
      }

      .detalle-lista {
        list-style: none;
        padding: 0;
        margin: 0 0 0.75rem 0;
        display: grid;
        gap: 0.25rem;
        font-size: 0.9rem;
      }

      .detalle-item {
        display: flex;
        justify-content: space-between;
      }

      .detalle-total {
        display: flex;
        justify-content: space-between;
        font-weight: 600;
        margin-bottom: 1rem;
      }

      .detalle-comentarios {
        font-size: 0.9rem;
        margin-bottom: 1rem;
        color: #444;
      }

      .btn-cerrar {
        display: block;
        margin-left: auto;
        padding: 0.4rem 1.2rem;
        border-radius: 999px;
        border: none;
        background: #e53935;
        color: #fff;
        font-size: 0.9rem;
        cursor: pointer;
      }
    `
  ]
})
export class PedidosComponent implements OnInit {
  pedidos: PedidoTicket[] = [];
  reservas: ReservaTicket[] = [];

  tab: 'pedidos' | 'reservas' = 'pedidos';

  pedidoSeleccionado: PedidoTicket | null = null;
  reservaSeleccionada: ReservaTicket | null = null;

  constructor(private pedidosService: PedidosService) {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  private cargarDatos(): void {
    this.pedidos = this.pedidosService.obtenerPedidos();
    this.reservas = this.pedidosService.obtenerReservas();
    console.log('[UserPedidos] datos cargados', {
      pedidos: this.pedidos,
      reservas: this.reservas,
    });
  }

  cambiarTab(tab: 'pedidos' | 'reservas'): void {
    this.tab = tab;
    // recargar siempre desde el servicio
    this.cargarDatos();
  }

  abrirDetallePedido(pedido: PedidoTicket): void {
    this.pedidoSeleccionado = pedido;
  }

  cerrarDetallePedido(): void {
    this.pedidoSeleccionado = null;
  }

  abrirDetalleReserva(reserva: ReservaTicket): void {
    this.reservaSeleccionada = reserva;
  }

  cerrarDetalleReserva(): void {
    this.reservaSeleccionada = null;
  }
}
