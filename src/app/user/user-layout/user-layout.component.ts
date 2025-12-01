import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthService, UsuarioCliente } from '../../core/service/auth.service';

@Component({
  standalone: true,
  selector: 'app-user-layout',
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <div class="shell">
      <!-- HEADER -->
      <header class="topbar">
        <a routerLink="/home" class="brand" (click)="closeOnMobile()">
          <img src="image/logo.jpg" alt="Punto Pizza" />
          <span>Punto Pizza</span>
        </a>

        <button
          class="menu-toggle"
          type="button"
          aria-label="Abrir menú"
          (click)="menuOpen = !menuOpen"
        >
          ☰
        </button>

        <nav class="nav" [class.open]="menuOpen">
          <a
            routerLink="/home"
            routerLinkActive="active"
            [routerLinkActiveOptions]="{ exact: true }"
            (click)="closeOnMobile()"
          >
            Inicio
          </a>

          <a
            routerLink="/menu"
            routerLinkActive="active"
            (click)="closeOnMobile()"
          >
            Menú
          </a>

          <a
            routerLink="/reservas"
            routerLinkActive="active"
            (click)="closeOnMobile()"
          >
            Reservas
          </a>

          <a
            routerLink="/pedidos"
            routerLinkActive="active"
            (click)="closeOnMobile()"
          >
            Mis pedidos
          </a>

          <!-- 🔐 Zona login / usuario -->
          <ng-container *ngIf="usuarioActual; else loginLink">
            <span class="user-name">
              Hola, {{ primerNombre(usuarioActual!.nombre) }}
            </span>
            <button
              type="button"
              class="login-link logout-btn"
              (click)="logout()"
            >
              Cerrar sesión
            </button>
          </ng-container>

          <ng-template #loginLink>
            <a
              routerLink="/login"
              class="login-link"
              routerLinkActive="active"
              (click)="closeOnMobile()"
            >
              Iniciar sesión
            </a>
          </ng-template>
        </nav>
      </header>

      <!-- CONTENIDO -->
      <main class="content">
        <router-outlet></router-outlet>
      </main>

      <!-- FOOTER -->
      <footer class="footer">
        <div class="footer-grid">
          <div class="footer-social">
            <span class="footer-social__label">Síguenos</span>
            <div class="footer-social__icons">
              <a
                href="https://www.facebook.com/PUNTOPIZZA.PE"
                target="_blank"
                rel="noopener"
                class="social-icon social-icon--fb"
                aria-label="Facebook Punto Pizza"
              >
                <i class="fa-brands fa-facebook-f"></i>
              </a>

              <a
                href="https://www.instagram.com/puntopizza.pe?fbclid=IwY2xjawN-aiFleHRuA2FlbQIxMABicmlkETFRdldzWUZ0dzFHaTRObzhBc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHmkK4j0eOYvlnn1SR4Y35lp7r13QXSxkuzCMjvRHbGiuIc7i2-Fw_k72WKlg_aem_epmWWSOcV3GcqzOMdyGS7Q"
                target="_blank"
                rel="noopener"
                class="social-icon social-icon--ig"
                aria-label="Instagram Punto Pizza"
              >
                <i class="fa-brands fa-instagram"></i>
              </a>

              <a
                href="https://www.tiktok.com/@punto.pizza.peru"
                target="_blank"
                rel="noopener"
                class="social-icon social-icon--tt"
                aria-label="TikTok Punto Pizza"
              >
                <i class="fa-brands fa-tiktok"></i>
              </a>

              <a
                href="https://wa.me/51979104910"
                target="_blank"
                rel="noopener"
                class="social-icon social-icon--wa"
                aria-label="WhatsApp Punto Pizza"
              >
                <i class="fa-brands fa-whatsapp"></i>
              </a>
            </div>
          </div>

          <div class="copy">
            © {{ year }} — Todos los derechos reservados
          </div>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    .shell {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    /* HEADER */
    .topbar {
      position: sticky;
      top: 0;
      z-index: 10;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      background: #b91c1c;
      color: #fff;
      padding: 1rem 1.5rem;
      width: 100%;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 0.7rem;
      color: #fff;
      text-decoration: none;
      font-weight: 800;
      letter-spacing: 0.2px;
    }

    .brand img {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      object-fit: cover;
    }

    .brand span {
      font-size: 1.2rem;
    }

    .nav {
      display: flex;
      align-items: center;
      gap: 1.2rem;
      flex-wrap: wrap;
    }

    .nav a {
      color: #fff;
      text-decoration: none;
      font-size: 1rem;
      padding: 0.45rem 0.85rem;
      border-radius: 0.6rem;
      transition: background 0.2s, transform 0.15s;
    }

    .nav a:hover {
      background: rgba(255, 255, 255, 0.12);
      transform: translateY(-1px);
    }

    .nav a.active {
      background: rgba(255, 255, 255, 0.18);
    }

    .nav .login-link {
      border: 1px solid rgba(255, 255, 255, 0.55);
      border-radius: 0.7rem;
      background: transparent;
      cursor: pointer;
    }

    .user-name {
      font-size: 0.9rem;
      margin-right: 0.25rem;
    }

    .logout-btn {
      background: transparent;
      color: #fff;
    }

    .logout-btn:hover {
      background: rgba(255, 255, 255, 0.12);
    }

    .menu-toggle {
      display: none;
      align-items: center;
      justify-content: center;
      width: 42px;
      height: 42px;
      border-radius: 0.6rem;
      background: rgba(255, 255, 255, 0.12);
      color: #fff;
      border: 0;
      cursor: pointer;
      font-size: 1.2rem;
    }

    /* CONTENIDO */
    .content {
      flex: 1;
      min-height: 0;
      width: 100%;
      max-width: 1100px;
      margin: 0 auto;
      padding: 1.5rem 1.25rem 2rem;
    }

    .footer {
      width: 100%;
      background: #0b1120;
      color: #d1d5db;
      padding: 1.6rem 1.5rem 1.4rem;
      margin-top: auto;
    }

    .footer-grid {
      max-width: 1100px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.75rem;
      text-align:Center;
    }

    .copy {
      font-size: 0.9rem;
      color: #9ca3af;
    }

    .footer-social {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.4rem;
    }

    .footer-social__label {
      font-size: 0.9rem;
      color: #e5e7eb;
    }

    .footer-social__icons {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
      justify-content: center;
    }

    .social-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 34px;
      height: 34px;
      border-radius: 999px;
      border: 1px solid rgba(209, 213, 219, 0.8);
      text-decoration: none;
      color: #f9fafb;
      font-size: 1.1rem;
      transition: transform 0.15s, box-shadow 0.15s, opacity 0.15s;
    }

    .social-icon--fb {
      background: #1877f2;
      border-color: transparent;
    }

    .social-icon--ig {
      background: radial-gradient(circle at 30% 30%, #fdf497 0, #fd5949 40%, #d6249f 70%, #285aeb 100%);
      border-color: transparent;
    }

    .social-icon--tt {
      background: #000000;
      border-color: transparent;
    }

    .social-icon--wa {
      background: #25d366;
      border-color: transparent;
    }

    .social-icon:hover {
      transform: translateY(-1px) scale(1.03);
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
      opacity: 0.95;
    }

    @media (max-width: 900px) {
      .brand img {
        width: 38px;
        height: 38px;
        border-radius: 10px;
      }

      .menu-toggle {
        display: inline-flex;
      }

      .nav {
        position: absolute;
        left: 0;
        right: 0;
        top: 100%;
        background: #b91c1c;
        display: grid;
        gap: 0.25rem;
        padding: 0.5rem 1.25rem 1rem;
        max-height: 0;
        overflow: hidden;
        transition: max-height 0.25s ease;
      }

      .nav.open {
        max-height: 260px;
      }

      .content {
        padding: 1.25rem 1rem 2rem;
      }

      .footer-grid {
        justify-content: center;
        text-align: center;
      }

      .footer-social {
        justify-content: center;
      }
    }
  `]
})
export class UserLayoutComponent implements OnInit, OnDestroy {
  year = new Date().getFullYear();
  menuOpen = false;

  usuarioActual: UsuarioCliente | null = null;
  private sub?: Subscription;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Estado inicial desde storage
    this.usuarioActual = this.authService.getClienteActual();

    // Escuchar cambios (login / logout / registro)
    this.sub = this.authService.authState$.subscribe(user => {
      this.usuarioActual = user;
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  primerNombre(nombre: string): string {
    return nombre.split(' ')[0] || nombre;
  }

  closeOnMobile() {
    this.menuOpen = false;
  }

  logout(): void {
    this.authService.logout();
    this.closeOnMobile();
    this.router.navigate(['/home']);
  }
}
