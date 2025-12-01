// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { adminAuthGuard } from './core/guards/admin-auth.guard';
import { clienteAuthGuard } from './core/guards/cliente-auth.guard';

export const routes: Routes = [
  // ===== LAYOUT CLIENTE =====
  {
    path: '',
    loadComponent: () =>
      import('./user/user-layout/user-layout.component').then(
        m => m.UserLayoutComponent
      ),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'home' },

      {
        path: 'home',
        loadComponent: () =>
          import('./user/pages/home.component').then(m => m.HomeComponent),
      },
      {
        path: 'menu',
        loadComponent: () =>
          import('./user/pages/menu.component').then(m => m.MenuComponent),
      },
      {
        path: 'reservas',
        canActivate: [clienteAuthGuard],    // 👈 solo logueado
        loadComponent: () =>
          import('./user/pages/reservas.component').then(
            m => m.ReservasComponent
          ),
      },
      {
        path: 'pedidos',
        canActivate: [clienteAuthGuard],    // 👈 solo logueado
        loadComponent: () =>
          import('./user/pages/pedidos.component').then(
            m => m.PedidosComponent
          ),
      },
      {
        path: 'login',
        loadComponent: () =>
          import('./user/pages/login.component').then(
            m => m.LoginComponent
          ),
      },
    ],
  },

  // ===== LOGIN ADMIN (SIN GUARD) =====
  {
    path: 'admin/login',
    loadComponent: () =>
      import('./admin/admin-login.component').then(
        m => m.AdminLoginComponent
      ),
  },

  // ===== RUTAS ADMIN PROTEGIDAS =====
  {
    path: 'admin',
    canActivate: [adminAuthGuard],
    loadComponent: () =>
      import('./admin/admin-dashboard.component').then(
        m => m.AdminDashboardComponent
      ),
  },
  {
    path: 'admin/productos',
    canActivate: [adminAuthGuard],
    loadComponent: () =>
      import('./admin/admin-productos.component').then(
        m => m.AdminProductosComponent
      ),
  },
  {
    path: 'admin/pedidos',
    canActivate: [adminAuthGuard],
    loadComponent: () =>
      import('./admin/admin-pedidos.component').then(
        m => m.AdminPedidosComponent
      ),
  },
  {
    path: 'admin/reservas',
    canActivate: [adminAuthGuard],
    loadComponent: () =>
      import('./admin/admin-reservas.component').then(
        m => m.AdminReservasComponent
      ),
  },
  {
    path: 'admin/clientes',
    canActivate: [adminAuthGuard],
    loadComponent: () =>
      import('./admin/admin-clientes.component').then(
        m => m.AdminClientesComponent
      ),
  },

  // CUALQUIER OTRA RUTA → HOME
  { path: '**', redirectTo: '' },
];
