// src/app/admin/admin-reservas.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  PedidosService,
  ReservaTicket,
  EstadoReserva
} from '../core/service/pedidos.service';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-admin-reservas',
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <section class="admin-wrapper">
      <header class="admin-header">
        <div>
          <h1>Gestionar reservas</h1>
          <p>
            Revisa las reservas realizadas por los clientes, actualiza su estado
            y consulta sus datos.
          </p>
        </div>

        <a class="btn-secondary" routerLink="/admin">
          ⬅ Volver al panel
        </a>
      </header>

      <section class="admin-card">
        <header class="admin-card__header">
          <h2>Listado de reservas</h2>
          <button class="btn-secondary" type="button" (click)="cargarReservas()">
            Actualizar
          </button>
        </header>

        <p *ngIf="reservas.length === 0" class="hint">
          Aún no hay reservas registradas.
        </p>

        <table *ngIf="reservas.length > 0" class="tabla-reservas">
          <thead>
            <tr>
              <th># Reserva</th>
              <th>Fecha / hora</th>
              <th>Cliente</th>
              <th>Personas</th>
              <th>Tipo</th>
              <th>Estado</th>
              <th style="width: 160px;">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let r of reservas">
              <td>{{ r.id | number : '4.0-0' }}</td>
              <td>
                {{ r.fecha }} — {{ r.hora }}
              </td>
              <td>{{ r.nombre }}</td>
              <td>{{ r.personas }}</td>
              <td>{{ r.tipoReserva }}</td>
              <td>
                <span
                  class="badge"
                  [class.badge--pendiente]="r.estado === 'Pendiente'"
                  [class.badge--aceptado]="r.estado === 'Aceptado'"
                  [class.badge--ocupado]="r.estado === 'Ocupado'"
                  [class.badge--concluido]="r.estado === 'Concluido'"
                >
                  {{ r.estado }}
                </span>
              </td>
              <td class="col-acciones">
                <select
                  [(ngModel)]="r.estado"
                  (ngModelChange)="cambiarEstado(r, $event)"
                >
                  <option *ngFor="let e of estadosReserva" [value]="e">
                    {{ e }}
                  </option>
                </select>

                <button
                  type="button"
                  class="btn-link"
                  (click)="abrirDetalle(r)"
                >
                  Ver detalle
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <!-- Modal detalle -->
      <div class="detalle-overlay" *ngIf="reservaSeleccionada">
        <div class="detalle-modal">
          <h3>
            Detalle reserva #{{ reservaSeleccionada!.id | number : '4.0-0' }}
          </h3>
          <p class="detalle-fecha">
            Creada:
            {{ reservaSeleccionada!.creadoEn | date : 'short' }}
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
              <span>Fecha / hora</span>
              <span>
                {{ reservaSeleccionada!.fecha }} — {{ reservaSeleccionada!.hora }}
              </span>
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

          <div
            class="detalle-comentarios"
            *ngIf="reservaSeleccionada!.comentarios"
          >
            <strong>Comentarios adicionales:</strong>
            <p>{{ reservaSeleccionada!.comentarios }}</p>
          </div>

          <button type="button" class="btn-cerrar" (click)="cerrarDetalle()">
            Cerrar
          </button>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .admin-wrapper {
      min-height: 100vh;
      padding: 2rem 3rem;
      background: #faf4f1;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI',
        sans-serif;
    }

    .admin-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }

    .admin-header h1 {
      margin: 0;
      font-size: 1.7rem;
    }

    .admin-header p {
      margin: 0.25rem 0 0;
      color: #6b5b60;
      font-size: 0.95rem;
    }

    .btn-secondary {
      border-radius: 999px;
      border: none;
      padding: 0.45rem 1.2rem;
      font-size: 0.9rem;
      cursor: pointer;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.4rem;
      background: #f3e6df;
      color: #4a3f44;
      text-decoration: none;
    }

    .admin-card {
      background: #ffffff;
      border-radius: 1.2rem;
      padding: 1.25rem 1.5rem;
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.08);
    }

    .admin-card__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      margin-bottom: 0.75rem;
    }

    .tabla-reservas {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.9rem;
    }

    .tabla-reservas th,
    .tabla-reservas td {
      padding: 0.55rem 0.4rem;
      border-bottom: 1px solid #f0e4de;
      text-align: left;
      vertical-align: middle;
    }

    .tabla-reservas th {
      font-weight: 600;
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 0.03em;
      color: #7a696f;
    }

    .hint {
      font-size: 0.9rem;
      color: #7a696f;
    }

    .col-acciones {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      align-items: flex-start;
    }

    .col-acciones select {
      border-radius: 999px;
      border: 1px solid #e0d4cf;
      padding: 0.25rem 0.6rem;
      font-size: 0.8rem;
      background: #fffdfb;
    }

    .badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 80px;
      padding: 0.15rem 0.6rem;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: 600;
    }

    .badge--pendiente {
      background: #ffe9c4;
      color: #b26a00;
    }

    .badge--aceptado {
      background: #c8f7dc;
      color: #1b7a46;
    }

    .badge--ocupado {
      background: #d7e3ff;
      color: #3656a5;
    }

    .badge--concluido {
      background: #f3e6ff;
      color: #7b3fa7;
    }

    .btn-link {
      background: transparent;
      border: none;
      padding: 0;
      font-size: 0.8rem;
      cursor: pointer;
      color: #ff6b35;
      font-weight: 600;
      text-decoration: underline;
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
      max-width: 380px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
    }

    .detalle-fecha {
      margin: 0 0 0.75rem;
      font-size: 0.85rem;
      color: #666;
    }

    .detalle-lista {
      list-style: none;
      padding: 0;
      margin: 0 0 0.75rem;
      display: grid;
      gap: 0.25rem;
      font-size: 0.9rem;
    }

    .detalle-item {
      display: flex;
      justify-content: space-between;
      gap: 0.5rem;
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
  `]
})
export class AdminReservasComponent implements OnInit {
  reservas: ReservaTicket[] = [];
  estadosReserva: EstadoReserva[] = [
    'Pendiente',
    'Aceptado',
    'Ocupado',
    'Concluido'
  ];

  reservaSeleccionada: ReservaTicket | null = null;

  constructor(private pedidosService: PedidosService) {}

  ngOnInit(): void {
    this.cargarReservas();
  }

 cargarReservas(): void {
  
  this.reservas = this.pedidosService.obtenerReservas(true); // 👈
}



 cambiarEstado(reserva: ReservaTicket, nuevoEstado: EstadoReserva): void {
  console.log('[AdminReservas] cambiarEstado()', { id: reserva.id, nuevoEstado });

  this.pedidosService.actualizarEstadoReserva(reserva.id, nuevoEstado);

  // Recargar lista desde el servicio (que ya guarda en localStorage)
  this.cargarReservas();
}


  abrirDetalle(reserva: ReservaTicket): void {
    this.reservaSeleccionada = reserva;
  }

  cerrarDetalle(): void {
    this.reservaSeleccionada = null;
  }
}
