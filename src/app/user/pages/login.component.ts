// src/app/user/pages/login.component.ts
import {
  Component,
  OnInit,
  OnDestroy,
  Renderer2,
  Inject
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { DOCUMENT } from '@angular/common';
import Swal from 'sweetalert2';
import { AuthService } from '../../core/service/auth.service';
import { Router } from '@angular/router';
import {
  NotificacionesService,
  RegistroNotificacionPayload
} from '../../core/service/notificaciones.service';

@Component({
  standalone: true,
  selector: 'app-user-login',
  imports: [CommonModule, FormsModule],
  template: `
    <section class="login-container">
      <div class="login-wrapper">
        <div class="login-card">
          <div class="tabs">
            <button
              type="button"
              class="tab"
              [class.active]="!modoRegistro"
              (click)="modoRegistro = false"
            >
              Iniciar sesión
            </button>
            <button
              type="button"
              class="tab"
              [class.active]="modoRegistro"
              (click)="modoRegistro = true"
            >
              Crear cuenta
            </button>
          </div>

          <h2 *ngIf="!modoRegistro">Bienvenido de nuevo</h2>
          <h2 *ngIf="modoRegistro">Crea tu cuenta</h2>
          <p class="subtitle">
            Disfruta de tus pizzas favoritas y gestiona tus pedidos y reservas.
          </p>

          <form #authForm="ngForm" (ngSubmit)="onSubmit(authForm)">
            <!-- Registro -->
            <ng-container *ngIf="modoRegistro">
              <div class="form-group">
                <label for="nombre">Nombre completo</label>
                <input
                  id="nombre"
                  type="text"
                  name="nombre"
                  [(ngModel)]="registroNombre"
                  required
                  placeholder="Ej. Kevin Flores"
                />
              </div>

              <div class="form-group">
                <label for="telefono">Teléfono / WhatsApp</label>
                <input
                  id="telefono"
                  type="tel"
                  name="telefono"
                  [(ngModel)]="registroTelefono"
                  required
                  placeholder="Ej. 987 654 321"
                />
              </div>

              <div class="form-group">
                <label for="registroEmail">Correo electrónico</label>
                <input
                  id="registroEmail"
                  type="email"
                  name="registroEmail"
                  [(ngModel)]="registroEmail"
                  required
                  email
                  placeholder="Ej. kevin@mail.com"
                />
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="registroPassword">Contraseña</label>
                  <input
                    id="registroPassword"
                    type="password"
                    name="registroPassword"
                    [(ngModel)]="registroPassword"
                    required
                    minlength="6"
                    placeholder="Mínimo 6 caracteres"
                  />
                </div>

                <div class="form-group">
                  <label for="registroConfirmar">Confirmar contraseña</label>
                  <input
                    id="registroConfirmar"
                    type="password"
                    name="registroConfirmar"
                    [(ngModel)]="registroConfirmar"
                    required
                    minlength="6"
                    placeholder="Repite la contraseña"
                  />
                </div>
              </div>
            </ng-container>

            <!-- Login -->
            <ng-container *ngIf="!modoRegistro">
              <div class="form-group">
                <label for="loginEmail">Correo electrónico</label>
                <input
                  id="loginEmail"
                  type="email"
                  name="loginEmail"
                  [(ngModel)]="loginEmail"
                  required
                  email
                  placeholder="Ej. kevin@mail.com"
                />
              </div>

              <div class="form-group">
                <label for="loginPassword">Contraseña</label>
                <input
                  id="loginPassword"
                  type="password"
                  name="loginPassword"
                  [(ngModel)]="loginPassword"
                  required
                  minlength="6"
                  placeholder="Ingresa tu contraseña"
                />
              </div>
            </ng-container>

            <button type="submit">
              {{ modoRegistro ? 'Crear cuenta' : 'Iniciar sesión' }}
            </button>

            <p class="toggle-text" *ngIf="!modoRegistro">
              ¿No tienes cuenta?
              <a href="#" (click)="cambiarModo($event)">Regístrate aquí</a>
            </p>

            <p class="toggle-text" *ngIf="modoRegistro">
              ¿Ya tienes cuenta?
              <a href="#" (click)="cambiarModo($event)">Inicia sesión aquí</a>
            </p>
          </form>
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host {
      display: block;
    }

    .login-container {
      width: 100%;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2.5rem 1rem;
    }

    .login-wrapper {
      width: 100%;
      max-width: 960px;
      display: flex;
      justify-content: center;
    }

    .login-card {
      background: linear-gradient(
        135deg,
        rgba(255, 255, 255, 0.98),
        rgba(248, 248, 248, 0.95)
      );
      padding: 2.5rem 3rem;
      border-radius: 1.8rem;
      width: 100%;
      max-width: 520px;
      box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3),
        0 0 20px rgba(255, 107, 53, 0.1);
      border: 1px solid rgba(255, 107, 53, 0.2);
      animation: fadeIn 0.8s ease-out;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .tabs {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 1.5rem;
      background: #f3f4f6;
      padding: 0.25rem;
      border-radius: 999px;
    }

    .tab {
      flex: 1;
      border: none;
      padding: 0.5rem 0.75rem;
      border-radius: 999px;
      background: transparent;
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.2s ease, color 0.2s ease,
        box-shadow 0.2s ease;
    }

    .tab.active {
      background: #ff6b35;
      color: #fff;
      box-shadow: 0 8px 18px rgba(255, 107, 53, 0.35);
    }

    h2 {
      text-align: center;
      margin-bottom: 0.4rem;
      font-size: 1.9rem;
      color: #111827;
    }

    .subtitle {
      text-align: center;
      margin-bottom: 1.6rem;
      font-size: 0.95rem;
      color: #6b7280;
    }

    form {
      display: flex;
      flex-direction: column;
      gap: 1.2rem;
    }

    .form-row {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .form-group {
      flex: 1;
      min-width: 160px;
      display: flex;
      flex-direction: column;
    }

    label {
      font-size: 0.9rem;
      margin-bottom: 0.3rem;
      color: #374151;
      font-weight: 500;
    }

    input {
      padding: 0.65rem 0.85rem;
      border-radius: 0.8rem;
      border: 2px solid #e5e7eb;
      font-size: 0.95rem;
      outline: none;
      font-family: inherit;
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }

    input:focus {
      border-color: #ff6b35;
      box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.18);
    }

    button[type='submit'] {
      margin-top: 0.5rem;
      width: 100%;
      padding: 0.9rem;
      border-radius: 999px;
      border: none;
      background: linear-gradient(135deg, #ff6b35, #ff8a3c);
      color: #fff;
      font-weight: 700;
      font-size: 1rem;
      cursor: pointer;
      transition: all 0.25s ease;
      box-shadow: 0 10px 28px rgba(255, 107, 53, 0.45);
    }

    button[type='submit']:hover {
      background: linear-gradient(135deg, #ff8a3c, #ffb05c);
      transform: translateY(-2px);
      box-shadow: 0 14px 34px rgba(255, 107, 53, 0.55);
    }

    .toggle-text {
      margin-top: 0.8rem;
      font-size: 0.85rem;
      text-align: center;
      color: #6b7280;
    }

    .toggle-text a {
      color: #ff6b35;
      font-weight: 600;
      text-decoration: none;
    }

    .toggle-text a:hover {
      text-decoration: underline;
    }

    @media (max-width: 768px) {
      .login-card {
        padding: 2rem 1.5rem;
        border-radius: 1.3rem;
      }

      h2 {
        font-size: 1.6rem;
      }
    }
  `]
})
export class LoginComponent implements OnInit, OnDestroy {
  modoRegistro = false;

  // login
  loginEmail = '';
  loginPassword = '';

  // registro
  registroNombre = '';
  registroTelefono = '';
  registroEmail = '';
  registroPassword = '';
  registroConfirmar = '';

  constructor(
    private authService: AuthService,
    private renderer: Renderer2,
    @Inject(DOCUMENT) private document: Document,
    private router: Router,
    private notificacionesService: NotificacionesService   
  ) {}

  ngOnInit(): void {
    // mismo fondo de reservas
    this.renderer.setStyle(
      this.document.body,
      'background-image',
      'linear-gradient(rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.75)), url("image/reserva.png")'
    );
    this.renderer.setStyle(this.document.body, 'background-size', 'cover');
    this.renderer.setStyle(this.document.body, 'background-position', 'center');
    this.renderer.setStyle(this.document.body, 'background-attachment', 'fixed');
    this.renderer.setStyle(this.document.body, 'background-repeat', 'no-repeat');
  }

  ngOnDestroy(): void {
    // quitar fondo cuando salga del login
    this.renderer.removeStyle(this.document.body, 'background-image');
    this.renderer.removeStyle(this.document.body, 'background-size');
    this.renderer.removeStyle(this.document.body, 'background-position');
    this.renderer.removeStyle(this.document.body, 'background-attachment');
    this.renderer.removeStyle(this.document.body, 'background-repeat');
  }

  cambiarModo(event: Event): void {
    event.preventDefault();
    this.modoRegistro = !this.modoRegistro;
  }

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      Swal.fire({
        title: 'Formulario incompleto',
        text: 'Por favor, llena todos los campos requeridos.',
        icon: 'warning',
        confirmButtonText: 'Entendido'
      });
      return;
    }

    if (this.modoRegistro) {
      this.registrar();
    } else {
      this.iniciarSesion();
    }
  }

  private registrar(): void {
  if (this.registroPassword !== this.registroConfirmar) {
    Swal.fire({
      title: 'Contraseñas diferentes',
      text: 'La contraseña y la confirmación no coinciden.',
      icon: 'error',
      confirmButtonText: 'Revisar'
    });
    return;
  }

  try {
    this.authService.registrar({
      nombre: this.registroNombre,
      email: this.registroEmail,
      telefono: this.registroTelefono,
      password: this.registroPassword
    });

    // 📧 ENVÍO DE CORREO REAL
    this.notificacionesService.enviarCorreoRegistro({
      email: this.registroEmail,
      nombre: this.registroNombre
    }).subscribe({
      next: () => console.log('Correo enviado correctamente'),
      error: err => console.warn('Error enviando correo', err)
    });

    Swal.fire({
      title: 'Cuenta creada',
      text: `Tu cuenta ha sido registrada correctamente. Bienvenido, ${this.registroNombre}.`,
      icon: 'success',
      confirmButtonText: 'Ir al menú'
    }).then(() => {
      this.router.navigate(['/menu']);
    });

    this.modoRegistro = false;

  } catch (e: any) {
    Swal.fire({
      title: 'No se pudo registrar',
      text: e?.message || 'Ocurrió un error al registrar la cuenta.',
      icon: 'error',
      confirmButtonText: 'Entendido'
    });
  }
}


  private iniciarSesion(): void {
    try {
      const usuario = this.authService.login(this.loginEmail, this.loginPassword);

      Swal.fire({
        title: 'Sesión iniciada',
        text: `Bienvenido, ${usuario.nombre}.`,
        icon: 'success',
        confirmButtonText: 'Ir al menú'
      }).then(() => {
        this.router.navigate(['/menu']);
      });

      // limpiar campos
      this.loginEmail = '';
      this.loginPassword = '';
    } catch (e: any) {
      Swal.fire({
        title: 'Error al iniciar sesión',
        text: e?.message || 'No se pudo iniciar sesión.',
        icon: 'error',
        confirmButtonText: 'Reintentar'
      });
    }
  }
}
