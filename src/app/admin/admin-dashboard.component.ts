// src/app/admin/admin-dashboard.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AdminAuthService, RolAdmin } from '../core/service/admin-auth.service';

@Component({
  standalone: true,
  selector: 'app-admin-dashboard',
  imports: [CommonModule],
  template: `
    <section class="admin-shell">
      <!-- CABECERA -->
      <header class="admin-header">
        <div class="admin-header__left">
          <h1>Panel de administración</h1>
          <p>
            Desde aquí puedes gestionar los productos del menú, los pedidos
            para recoger en local, las reservas de mesa y los clientes
            (según tu rol).
          </p>
        </div>

        <div class="admin-header__actions">
          <!-- Gestionar clientes: SOLO ADMIN -->
          <button
            *ngIf="esAdmin"
            type="button"
            class="chip-btn"
            (click)="irClientes()"
          >
            👥 Gestionar clientes
          </button>

          <button
            type="button"
            class="chip-btn chip-btn--danger"
            (click)="cerrarSesion()"
          >
            ⏏ Cerrar sesión
          </button>
        </div>
      </header>

      <!-- TARJETAS PRINCIPALES -->
      <section class="cards-grid">
        <!-- Productos: ADMIN + TRABAJADOR -->
        <article
          class="card"
          *ngIf="esAdmin || esTrabajador"
          (click)="irProductos()"
        >
          <div class="card__icon card__icon--productos">
            🍕
          </div>
          <div class="card__body">
            <h2>Productos</h2>
            <p>
              Crear, editar, activar o desactivar los productos que se muestran en el menú.
            </p>
          </div>
          <div class="card__footer">
            <span>Entrar a gestión</span>
            <span class="card__arrow">➜</span>
          </div>
        </article>

        <!-- Pedidos: TODOS LOS ROLES (admin, trabajador, cajero) -->
        <article class="card" (click)="irPedidos()">
          <div class="card__icon card__icon--pedidos">
            🧾
          </div>
          <div class="card__body">
            <h2>Pedidos</h2>
            <p>
              Revisar tickets generados por los clientes y actualizar el estado del pedido.
            </p>
          </div>
          <div class="card__footer">
            <span>Ver pedidos</span>
            <span class="card__arrow">➜</span>
          </div>
        </article>

        <!-- Reservas: ADMIN + TRABAJADOR -->
        <article
          class="card"
          *ngIf="esAdmin || esTrabajador"
          (click)="irReservas()"
        >
          <div class="card__icon card__icon--reservas">
            📅
          </div>
          <div class="card__body">
            <h2>Reservas</h2>
            <p>
              Confirmar reservas, marcar mesas como ocupadas o concluidas y organizar el salón.
            </p>
          </div>
          <div class="card__footer">
            <span>Ver reservas</span>
            <span class="card__arrow">➜</span>
          </div>
        </article>
      </section>
    </section>
  `,
  styles: [`
    .admin-shell {
      min-height: 100vh;
      padding: 2.5rem 3rem;
      background: #faf4f1;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }

    /* CABECERA */
    .admin-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .admin-header__left h1 {
      margin: 0 0 0.35rem;
      font-size: 2rem;
      letter-spacing: 0.02em;
      color: #111827;
    }

    .admin-header__left p {
      margin: 0;
      max-width: 520px;
      color: #6b5b60;
      font-size: 0.95rem;
    }

    .admin-header__actions {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      flex-wrap: wrap;
    }

    .chip-btn {
      border: none;
      border-radius: 999px;
      padding: 0.55rem 1.15rem;
      background: #f3e6df;
      color: #43302e;
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      box-shadow: 0 8px 18px rgba(0, 0, 0, 0.06);
      transition: transform 0.12s ease, box-shadow 0.12s ease, background 0.12s ease;
    }

    .chip-btn:hover {
      transform: translateY(-1px);
      box-shadow: 0 10px 22px rgba(0, 0, 0, 0.12);
      background: #e9dbd3;
    }

    .chip-btn--danger {
      background: #fee2e2;
      color: #b91c1c;
    }

    .chip-btn--danger:hover {
      background: #fecaca;
    }

    /* TARJETAS */
    .cards-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 1.5rem;
    }

    .card {
      background: #ffffff;
      border-radius: 1.4rem;
      padding: 1.4rem 1.5rem 1.2rem;
      box-shadow: 0 20px 45px rgba(0, 0, 0, 0.08);
      display: flex;
      flex-direction: column;
      gap: 0.9rem;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: transform 0.18s ease, box-shadow 0.18s ease, translate 0.18s ease;
    }

    .card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at top left, rgba(255, 107, 53, 0.12), transparent 55%);
      opacity: 0;
      transition: opacity 0.18s ease;
      pointer-events: none;
    }

    .card:hover {
      transform: translateY(-4px);
      box-shadow: 0 26px 60px rgba(0, 0, 0, 0.14);
    }

    .card:hover::before {
      opacity: 1;
    }

    .card__icon {
      width: 42px;
      height: 42px;
      border-radius: 1rem;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 1.4rem;
    }

    .card__icon--productos {
      background: rgba(251, 146, 60, 0.16);
    }

    .card__icon--pedidos {
      background: rgba(59, 130, 246, 0.16);
    }

    .card__icon--reservas {
      background: rgba(52, 211, 153, 0.16);
    }

    .card__body h2 {
      margin: 0 0 0.3rem;
      font-size: 1.15rem;
      color: #111827;
    }

    .card__body p {
      margin: 0;
      color: #6b5b60;
      font-size: 0.9rem;
    }

    .card__footer {
      margin-top: 0.3rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.85rem;
      color: #9b4b34;
      font-weight: 600;
    }

    .card__arrow {
      font-size: 1rem;
      transition: transform 0.18s ease;
    }

    .card:hover .card__arrow {
      transform: translateX(3px);
    }

    /* RESPONSIVE */
    @media (max-width: 1024px) {
      .admin-shell {
        padding: 2rem 1.5rem 2.5rem;
      }

      .cards-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 768px) {
      .admin-header {
        flex-direction: column;
        align-items: flex-start;
      }

      .cards-grid {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `]
})
export class AdminDashboardComponent implements OnInit {
  rol: RolAdmin | null = null;

  get esAdmin(): boolean {
    return this.rol === 'admin';
  }

  get esTrabajador(): boolean {
    return this.rol === 'trabajador';
  }

  get esCajero(): boolean {
    return this.rol === 'cajero';
  }

  constructor(
    private router: Router,
    private adminAuthService: AdminAuthService
  ) {}

  ngOnInit(): void {
    const user = this.adminAuthService.getUsuarioActual();
    this.rol = user?.rol ?? null;
  }

  irProductos(): void {
    this.router.navigate(['/admin/productos']);
  }

  irPedidos(): void {
    this.router.navigate(['/admin/pedidos']);
  }

  irReservas(): void {
    this.router.navigate(['/admin/reservas']);
  }

  irClientes(): void {
    this.router.navigate(['/admin/clientes']);
  }

  cerrarSesion(): void {
    this.adminAuthService.logout();
    this.router.navigate(['/admin/login']);
  }
}
