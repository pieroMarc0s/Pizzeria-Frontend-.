// src/app/admin/admin-pedidos.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  PedidosService,
  PedidoTicket,
  EstadoPedido
} from '../core/service/pedidos.service';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-admin-pedidos',
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <section class="admin-wrapper">
      <header class="admin-header">
        <div>
          <h1>Gestionar pedidos</h1>
          <p>
            Revisa los tickets generados por los clientes y actualiza su estado.
          </p>
        </div>

        <a class="btn-secondary" routerLink="/admin">
          ⬅ Volver al panel
        </a>
      </header>

      <section class="admin-card">
        <header class="admin-card__header">
          <h2>Listado de pedidos</h2>
          <button class="btn-secondary" type="button" (click)="cargarPedidos()">
            Actualizar
          </button>
        </header>

        <p *ngIf="pedidos.length === 0" class="hint">
          Aún no hay pedidos registrados.
        </p>

        <table *ngIf="pedidos.length > 0" class="tabla-pedidos">
          <thead>
            <tr>
              <th># Ticket</th>
              <th>Fecha y hora</th>
              <th>Total</th>
              <th>Estado</th>
              <th style="width: 160px;">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let p of pedidos">
              <td>{{ p.id | number : '4.0-0' }}</td>
              <td>{{ p.creadoEn | date : 'short' }}</td>
              <td>S/ {{ p.total | number : '1.2-2' }}</td>
              <td>
                <span
                  class="badge"
                  [class.badge--pendiente]="p.estado === 'Pendiente'"
                  [class.badge--listo]="p.estado === 'Listo'"
                  [class.badge--recogido]="p.estado === 'Recogido'"
                >
                  {{ p.estado }}
                </span>
              </td>
              <td class="col-acciones">
                <select
                  [(ngModel)]="p.estado"
                  (ngModelChange)="cambiarEstado(p, $event)"
                >
                  <option value="Pendiente">Pendiente</option>
                  <option value="Listo">Listo</option>
                  <option value="Recogido">Recogido</option>
                </select>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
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
      background: #fcebea;
      color: #e53935;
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

    .tabla-pedidos {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.9rem;
    }

    .tabla-pedidos th,
    .tabla-pedidos td {
      padding: 0.55rem 0.4rem;
      border-bottom: 1px solid #f0e4de;
      text-align: left;
      vertical-align: middle;
    }

    .tabla-pedidos th {
      font-weight: 600;
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 0.03em;
      color: #7a696f;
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

    .badge--listo {
      background: #c8f7dc;
      color: #1b7a46;
    }

    .badge--recogido {
      background: #d7e3ff;
      color: #3656a5;
    }

    .hint {
      font-size: 0.9rem;
      color: #7a696f;
    }
  `]
})
export class AdminPedidosComponent implements OnInit {
  pedidos: PedidoTicket[] = [];

  constructor(private pedidosService: PedidosService) {}

  ngOnInit(): void {
    this.cargarPedidos();
  }

cargarPedidos(): void {
  
  this.pedidos = this.pedidosService.obtenerPedidos(true); // 👈 true = modo admin
}



  cambiarEstado(pedido: PedidoTicket, nuevoEstado: EstadoPedido): void {
    this.pedidosService.actualizarEstadoPedido(pedido.id, nuevoEstado);
    this.cargarPedidos();
  }
}
