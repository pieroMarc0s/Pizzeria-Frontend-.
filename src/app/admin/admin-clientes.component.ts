// src/app/admin/admin-clientes.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AuthService,
  UsuarioCliente
} from '../core/service/auth.service';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-admin-clientes',
  imports: [CommonModule, RouterModule],
  template: `
    <section class="admin-wrapper">
      <header class="admin-header">
        <div>
          <h1>Gestionar clientes</h1>
          <p>
            Revisa las cuentas creadas por los clientes para hacer pedidos y reservas.
          </p>
        </div>

        <a class="btn-secondary" routerLink="/admin">
          ⬅ Volver al panel
        </a>
      </header>

      <article class="admin-card">
        <header class="admin-card__header">
          <h2>Listado de clientes</h2>
          <span class="total" *ngIf="clientes.length">
            Total: {{ clientes.length }}
          </span>
        </header>

        <p *ngIf="!clientes.length" class="hint">
          Aún no hay clientes registrados. Cuando alguien cree una cuenta desde la web,
          aparecerá aquí.
        </p>

        <table
          class="tabla-clientes"
          *ngIf="clientes.length"
        >
          <thead>
            <tr>
              <th>#</th>
              <th>Nombre</th>
              <th>Correo</th>
              <th>Teléfono</th>
              <th>Rol</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let c of clientes">
              <td>{{ c.id }}</td>
              <td>{{ c.nombre }}</td>
              <td>{{ c.email }}</td>
              <td>{{ c.telefono }}</td>
              <td>{{ c.rol | titlecase }}</td>
            </tr>
          </tbody>
        </table>
      </article>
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

    .total {
      font-size: 0.9rem;
      color: #6b5b60;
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

    .tabla-clientes {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.85rem;
      margin-top: 0.5rem;
    }

    .tabla-clientes th,
    .tabla-clientes td {
      padding: 0.55rem 0.4rem;
      border-bottom: 1px solid #f0e4de;
      text-align: left;
      vertical-align: middle;
    }

    .tabla-clientes th {
      font-weight: 600;
      font-size: 0.78rem;
      text-transform: uppercase;
      letter-spacing: 0.03em;
      color: #7a696f;
    }

    .hint {
      margin-top: 0.3rem;
      font-size: 0.85rem;
      color: #8a7a7f;
    }

    @media (max-width: 900px) {
      .admin-wrapper {
        padding: 1.5rem;
      }

      .admin-header {
        flex-direction: column;
        align-items: flex-start;
      }

      .tabla-clientes {
        font-size: 0.8rem;
      }
    }
  `]
})
export class AdminClientesComponent implements OnInit {
  clientes: UsuarioCliente[] = [];

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.clientes = this.authService.getClientes();
  }
}
