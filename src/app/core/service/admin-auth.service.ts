// src/app/core/service/admin-auth.service.ts
import { Injectable } from '@angular/core';

export type RolAdmin = 'admin' | 'trabajador' | 'cajero';

export interface AdminUser {
  email: string;
  password: string;
  rol: RolAdmin;
  nombre: string;
}

const STORAGE_KEY = 'pp_admin_session';

@Injectable({
  providedIn: 'root'
})
export class AdminAuthService {
  // 👇 Usuarios fijos del panel
  private usuarios: AdminUser[] = [
    {
      email: 'admin@puntopizza.com',
      password: 'Admin123*',
      rol: 'admin',
      nombre: 'Administrador'
    },
    {
      email: 'mozo@puntopizza.com',
      password: 'Trabajador123*',
      rol: 'trabajador',
      nombre: 'Trabajador'
    },
    {
      email: 'cajero@puntopizza.com',
      password: 'Cajero123*',
      rol: 'cajero',
      nombre: 'Cajero'
    }
  ];

  private usuarioActual: AdminUser | null = null;

  constructor() {
    this.cargarDesdeStorage();
  }

  // ========= PERSISTENCIA LOCAL =========
  private cargarDesdeStorage(): void {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      this.usuarioActual = null;
      return;
    }

    try {
      this.usuarioActual = JSON.parse(raw);
    } catch {
      this.usuarioActual = null;
    }
  }

  private guardarEnStorage(): void {
    if (this.usuarioActual) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.usuarioActual));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  // ========= LOGIN / LOGOUT =========
  login(email: string, password: string): AdminUser {
    const user = this.usuarios.find(
      u =>
        u.email.toLowerCase() === email.toLowerCase().trim() &&
        u.password === password
    );

    if (!user) {
      throw new Error('Correo o contraseña incorrectos.');
    }

    this.usuarioActual = user;
    this.guardarEnStorage();
    return user;
  }

  logout(): void {
    this.usuarioActual = null;
    this.guardarEnStorage();
  }

  isLoggedIn(): boolean {
    return !!this.usuarioActual;
  }

  getUsuarioActual(): AdminUser | null {
    return this.usuarioActual ? { ...this.usuarioActual } : null;
  }

  tieneRol(rol: RolAdmin): boolean {
    return this.usuarioActual?.rol === rol;
  }
}
