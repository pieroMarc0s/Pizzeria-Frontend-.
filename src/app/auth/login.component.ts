// src/app/auth/login.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import {
  NotificacionesService,
  RegistroNotificacionPayload
} from '../core/service/notificaciones.service'; // 👈 OJO: ruta correcta (sube 1 nivel)

type RolUsuario = 'ADMIN' | 'CLIENTE';

interface AuthUser {
  nombre: string;
  email: string;
  rol: RolUsuario;
}

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <section class="auth-wrapper">
      <div class="auth-card">
        <h1 class="title">Iniciar sesión</h1>
        <p class="subtitle">
          Ingresa con tu correo y contraseña para continuar.
        </p>

        <form #loginForm="ngForm" (ngSubmit)="onLogin(loginForm)">
          <div class="field">
            <label for="loginEmail">Correo electrónico</label>
            <input
              id="loginEmail"
              type="email"
              name="loginEmail"
              [(ngModel)]="loginEmail"
              required
            />
          </div>

          <div class="field">
            <label for="loginPassword">Contraseña</label>
            <input
              id="loginPassword"
              type="password"
              name="loginPassword"
              [(ngModel)]="loginPassword"
              required
            />
          </div>

          <p *ngIf="loginError" class="error">
            {{ loginError }}
          </p>

          <button
            type="submit"
            class="btn-primary"
            [disabled]="loginLoading || !loginForm.valid"
          >
            {{ loginLoading ? 'Ingresando...' : 'Iniciar sesión' }}
          </button>
        </form>
      </div>

      <div class="auth-card auth-card--secondary">
        <h2 class="title-sm">¿Aún no tienes cuenta?</h2>
        <p class="subtitle">
          Muy pronto aquí podrás crear tu cuenta de cliente para guardar tus
          datos y ver tu historial.
        </p>

        <button type="button" class="btn-outline" disabled>
          Crear cuenta (pendiente)
        </button>
      </div>
    </section>
  `,
  styles: [`
    .auth-wrapper {
      min-height: calc(100vh - 120px);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 2rem;
      padding: 2rem 1rem;
      background: #faf4f1;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI',
        sans-serif;
      flex-wrap: wrap;
    }

    .auth-card {
      background: #ffffff;
      border-radius: 1.2rem;
      padding: 1.75rem 1.9rem;
      max-width: 380px;
      width: 100%;
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.08);
    }

    .auth-card--secondary {
      background: #fff7f3;
    }

    .title {
      margin: 0 0 0.5rem;
      font-size: 1.6rem;
      color: #3b2b2f;
    }

    .title-sm {
      margin: 0 0 0.5rem;
      font-size: 1.25rem;
      color: #3b2b2f;
    }

    .subtitle {
      margin: 0 0 1.5rem;
      font-size: 0.95rem;
      color: #6b5b60;
    }

    form {
      display: flex;
      flex-direction: column;
      gap: 0.9rem;
    }

    .field {
      display: flex;
      flex-direction: column;
      gap: 0.3rem;
      font-size: 0.9rem;
    }

    label {
      font-weight: 600;
      color: #4a3f44;
    }

    input {
      border-radius: 0.8rem;
      border: 1px solid #e0d4cf;
      padding: 0.48rem 0.65rem;
      font-size: 0.9rem;
      outline: none;
      background: #fffdfb;
      transition: border-color 0.15s, box-shadow 0.15s;
    }

    input:focus {
      border-color: #ff6b35;
      box-shadow: 0 0 0 1px rgba(255, 107, 53, 0.2);
    }

    .btn-primary,
    .btn-outline {
      border-radius: 999px;
      padding: 0.5rem 1.4rem;
      font-size: 0.95rem;
      cursor: pointer;
      font-weight: 600;
      border: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.4rem;
      width: 100%;
    }

    .btn-primary {
      background: #ff6b35;
      color: #ffffff;
      box-shadow: 0 14px 28px rgba(255, 107, 53, 0.32);
    }

    .btn-primary:disabled {
      opacity: 0.7;
      cursor: default;
      box-shadow: none;
    }

    .btn-outline {
      background: transparent;
      border: 1px dashed #e64a19;
      color: #e64a19;
    }

    .btn-outline:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .error {
      margin: 0;
      font-size: 0.85rem;
      color: #d64545;
    }

    @media (max-width: 768px) {
      .auth-wrapper {
        padding: 1.5rem 1rem;
      }

      .auth-card {
        max-width: 100%;
      }
    }
  `]
})
export class LoginComponent {
  private readonly ADMIN_EMAIL = 'admin@puntopizza.com';
  private readonly ADMIN_PASSWORD = 'Admin123*';

  loginEmail = '';
  loginPassword = '';
  loginError = '';
  loginLoading = false;

  constructor(
    private router: Router,
    private notificacionesService: NotificacionesService
  ) {}

  onLogin(form: NgForm): void {
    if (form.invalid) {
      return;
    }

    this.loginError = '';
    this.loginLoading = true;

    const email = this.loginEmail.trim().toLowerCase();
    const password = this.loginPassword;

    // 👉 ADMIN
    if (email === this.ADMIN_EMAIL && password === this.ADMIN_PASSWORD) {
      const adminUser: AuthUser = {
        nombre: 'Administrador',
        email: this.ADMIN_EMAIL,
        rol: 'ADMIN'
      };

      localStorage.setItem('pp_auth_user', JSON.stringify(adminUser));

      this.loginLoading = false;
      this.router.navigate(['/admin']);
      return;
    }

    // 👉 CLIENTE
    const clienteUser: AuthUser = {
      nombre: 'Cliente',
      email: this.loginEmail,
      rol: 'CLIENTE'
    };

    localStorage.setItem('pp_auth_user', JSON.stringify(clienteUser));

    // 🔔 Intento de envío de correo de bienvenida (no bloquea el flujo)
    const payload: RegistroNotificacionPayload = {
      email: clienteUser.email,
      nombre: clienteUser.nombre
    };

    this.notificacionesService.enviarCorreoRegistro(payload).subscribe({
      next: () => {
        console.log('Correo de registro enviado correctamente');
      },
      error: (err: unknown) => {
        console.warn('No se pudo enviar el correo de registro', err);
      }
    });

    this.loginLoading = false;
    this.router.navigate(['/menu']);
  }
}
