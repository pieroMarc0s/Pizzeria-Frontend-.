// src/app/core/service/auth.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type RolCliente = 'cliente';

export interface UsuarioCliente {
  id: number;
  nombre: string;
  email: string;
  telefono: string;
  password: string;
  rol: RolCliente;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly STORAGE_CLIENTES = 'pp_clientes';
  private readonly STORAGE_SESSION = 'pp_cliente_sesion';

  private clientes: UsuarioCliente[] = [];
  private clienteActual: UsuarioCliente | null = null;

  // Observable para que otras partes (header, etc.) sepan si hay sesión
  private authChange$ = new BehaviorSubject<UsuarioCliente | null>(null);
  authState$ = this.authChange$.asObservable();

  constructor() {
    this.cargarDesdeStorage();
  }

  // ================== STORAGE ==================

  private cargarDesdeStorage(): void {
    try {
      const rawClientes = localStorage.getItem(this.STORAGE_CLIENTES);
      const rawSesion = localStorage.getItem(this.STORAGE_SESSION);

      this.clientes = rawClientes ? JSON.parse(rawClientes) : [];
      this.clienteActual = rawSesion ? JSON.parse(rawSesion) : null;

      // notificar estado inicial
      this.authChange$.next(this.clienteActual);
    } catch {
      this.clientes = [];
      this.clienteActual = null;
      this.authChange$.next(null);
    }
  }

  private guardarClientes(): void {
    localStorage.setItem(this.STORAGE_CLIENTES, JSON.stringify(this.clientes));
  }

  private guardarSesion(): void {
    if (this.clienteActual) {
      localStorage.setItem(
        this.STORAGE_SESSION,
        JSON.stringify(this.clienteActual)
      );
    } else {
      localStorage.removeItem(this.STORAGE_SESSION);
    }
    // notificar cambio
    this.authChange$.next(this.clienteActual);
  }

  // ================== REGISTRO / LOGIN ==================

  registrar(data: {
    nombre: string;
    email: string;
    telefono: string;
    password: string;
  }): UsuarioCliente {
    const existe = this.clientes.some(
      c => c.email.toLowerCase() === data.email.toLowerCase()
    );
    if (existe) {
      throw new Error('Ya existe una cuenta registrada con ese correo.');
    }

    const nuevo: UsuarioCliente = {
      id: this.clientes.length
        ? Math.max(...this.clientes.map(c => c.id)) + 1
        : 1,
      nombre: data.nombre,
      email: data.email,
      telefono: data.telefono,
      password: data.password,
      rol: 'cliente'
    };

    this.clientes.push(nuevo);
    this.clienteActual = nuevo;
    this.guardarClientes();
    this.guardarSesion();

    return nuevo;
  }

  login(email: string, password: string): UsuarioCliente {
    const usuario = this.clientes.find(
      c => c.email.toLowerCase() === email.toLowerCase()
    );

    if (!usuario || usuario.password !== password) {
      throw new Error('Correo o contraseña incorrectos.');
    }

    this.clienteActual = usuario;
    this.guardarSesion();
    return usuario;
  }

  logout(): void {
    this.clienteActual = null;
    this.guardarSesion();
  }

  // ================== MÉTODOS PARA EL RESTO DE LA APP ==================

  /** Clientes para el panel de administración */
  getClientes(): UsuarioCliente[] {
    return [...this.clientes];
  }

  /** Cliente que está logueado en la web */
  getClienteActual(): UsuarioCliente | null {
    return this.clienteActual ? { ...this.clienteActual } : null;
  }

  /** Atajo por si luego quieres usarlo */
  isLoggedIn(): boolean {
    return !!this.clienteActual;
  }
}
