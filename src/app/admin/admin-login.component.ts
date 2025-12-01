// src/app/admin/admin-login.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AdminAuthService } from '../core/service/admin-auth.service';

@Component({
  standalone: true,
  selector: 'app-admin-login',
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <section class="login-wrapper">
      <div class="login-card">
        <h1>Acceso administrador</h1>
        <p class="subtitle">
          Ingresa con las credenciales de administrador, trabajador o cajero para
          gestionar Punto Pizza.
        </p>

        <form #f="ngForm" (ngSubmit)="onSubmit(f)">
          <div class="field">
            <label for="email">Correo electrónico</label>
            <input
              id="email"
              type="email"
              name="email"
              [(ngModel)]="email"
              required
              placeholder="Escribe tu correo"
            />
          </div>

          <div class="field">
            <label for="password">Contraseña</label>
            <input
              id="password"
              type="password"
              name="password"
              [(ngModel)]="password"
              required
              placeholder="Contraseña"
            />
          </div>

          <button type="submit" class="btn-primary">
            Ingresar al panel
          </button>

          <p *ngIf="error" class="error">{{ error }}</p>
        </form>
      </div>
    </section>
  `,
  styles: [`
    .login-wrapper {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #faf4f1;
      padding: 2rem 1rem;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI',
        sans-serif;
    }

    .login-card {
      background: #ffffff;
      border-radius: 1.5rem;
      padding: 2rem 2.5rem;
      max-width: 420px;
      width: 100%;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.12);
    }

    h1 {
      margin: 0 0 0.5rem;
      font-size: 1.6rem;
    }

    .subtitle {
      margin: 0 0 1.5rem;
      color: #6b5b60;
      font-size: 0.95rem;
    }

    form {
      display: grid;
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
      padding: 0.55rem 0.7rem;
      font-size: 0.95rem;
      outline: none;
      background: #fffdfb;
      transition: border-color 0.15s, box-shadow 0.15s;
    }

    input:focus {
      border-color: #ff6b35;
      box-shadow: 0 0 0 1px rgba(255, 107, 53, 0.2);
    }

    .btn-primary {
      margin-top: 0.5rem;
      border-radius: 999px;
      border: none;
      padding: 0.6rem 1.2rem;
      font-size: 0.95rem;
      font-weight: 600;
      cursor: pointer;
      background: #ff6b35;
      color: #fff;
      box-shadow: 0 14px 28px rgba(255, 107, 53, 0.32);
    }

    .btn-primary:disabled {
      opacity: 0.7;
      cursor: default;
      box-shadow: none;
    }

    .error {
      margin-top: 0.5rem;
      color: #d64545;
      font-size: 0.85rem;
    }
  `]
})
export class AdminLoginComponent {
  email = '';
  password = '';
  error = '';

  constructor(
    private adminAuth: AdminAuthService,
    private router: Router
  ) {}

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      this.error = 'Completa correo y contraseña.';
      return;
    }

    this.error = '';
    try {
      this.adminAuth.login(this.email, this.password);
      // ✅ si login OK -> panel
      this.router.navigate(['/admin']);
    } catch (e: any) {
      this.error = e?.message || 'No se pudo iniciar sesión.';
    }
  }
}
