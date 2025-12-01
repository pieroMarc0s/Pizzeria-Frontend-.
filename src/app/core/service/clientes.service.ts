// src/app/core/service/clientes.service.ts
import { Injectable } from '@angular/core';

export interface Cliente {
  id: number;
  nombre: string;
  telefono: string;
  email: string;
  password: string;
  creadoEn: string; // ISO date
}

const STORAGE_CLIENTES_KEY = 'pp_clientes';

@Injectable({
  providedIn: 'root',
})
export class ClientesService {
  private clientes: Cliente[] = [];

  constructor() {
    this.cargarDesdeStorage();
  }

  private cargarDesdeStorage(): void {
    try {
      const raw = localStorage.getItem(STORAGE_CLIENTES_KEY);
      this.clientes = raw ? JSON.parse(raw) : [];
      console.log('[ClientesService] Cargado', this.clientes);
    } catch (err) {
      console.error('[ClientesService] Error cargando clientes', err);
      this.clientes = [];
    }
  }

  private guardarEnStorage(): void {
    localStorage.setItem(STORAGE_CLIENTES_KEY, JSON.stringify(this.clientes));
  }

  private generarNuevoId(): number {
    if (!this.clientes.length) {
      return 1;
    }
    const max = Math.max(...this.clientes.map(c => c.id));
    return max + 1;
  }

  obtenerClientes(): Cliente[] {
    return [...this.clientes];
  }

  buscarPorEmail(email: string): Cliente | undefined {
    const correo = email.trim().toLowerCase();
    return this.clientes.find(
      c => c.email.trim().toLowerCase() === correo
    );
  }

  registrarCliente(data: {
    nombre: string;
    telefono: string;
    email: string;
    password: string;
  }): Cliente {
    const yaExiste = this.buscarPorEmail(data.email);
    if (yaExiste) {
      throw new Error('Ya existe una cuenta con ese correo.');
    }

    const nuevo: Cliente = {
      id: this.generarNuevoId(),
      nombre: data.nombre.trim(),
      telefono: data.telefono.trim(),
      email: data.email.trim(),
      password: data.password, // para demo: en texto plano
      creadoEn: new Date().toISOString(),
    };

    this.clientes.push(nuevo);
    this.guardarEnStorage();
    console.log('[ClientesService] Cliente registrado', nuevo);
    return nuevo;
  }

  validarLogin(email: string, password: string): Cliente | null {
    const correo = email.trim().toLowerCase();
    const cliente = this.clientes.find(
      c =>
        c.email.trim().toLowerCase() === correo &&
        c.password === password
    );

    return cliente ?? null;
  }
}
