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
import { PedidosService } from '../../core/service/pedidos.service';
import { AuthService } from '../../core/service/auth.service';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-user-reservas',
  imports: [CommonModule, FormsModule],
  template: `
    <section class="reservas-container">
      <div class="reservas-backdrop">
        <div class="reservas-wrapper">
          <form
            class="reservas-card"
            #formReserva="ngForm"
            (ngSubmit)="reservar(formReserva)"
          >
            <h2>Reserva tu mesa</h2>
            <p class="reservas-subtitle">
              Completa tus datos y te confirmaremos por WhatsApp o llamada.
            </p>

            <!-- Datos personales -->
            <div class="form-row">
              <div class="form-group">
                <label for="nombre">Nombre completo</label>
                <input
                  id="nombre"
                  type="text"
                  name="nombre"
                  [(ngModel)]="nombre"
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
                  [(ngModel)]="telefono"
                  required
                  placeholder="Ej. 987 654 321"
                />
              </div>
            </div>

            <div class="form-group">
              <label for="correo">Correo electrónico (opcional)</label>
              <input
                id="correo"
                type="email"
                name="correo"
                [(ngModel)]="correo"
                placeholder="Ej. kevin@mail.com"
              />
            </div>

            <!-- Fecha y hora -->
            <div class="form-row">
              <div class="form-group">
                <label for="fecha">Fecha</label>
                <input
                  id="fecha"
                  type="date"
                  name="fecha"
                  [(ngModel)]="fecha"
                  [min]="hoy"
                  required
                />
              </div>

              <div class="form-group">
                <label for="hora">Hora</label>
                <input
                  id="hora"
                  type="time"
                  name="hora"
                  [(ngModel)]="hora"
                  required
                  [min]="horaMinima"
                  [max]="horaMaxima"
                  (change)="validarHora()"
                />
                <small class="hora-nota">Horario: 3:00 PM - 11:00 PM</small>
              </div>

              <div class="form-group">
                <label for="personas">Personas</label>
                <select
                  id="personas"
                  name="personas"
                  [(ngModel)]="personas"
                  required
                >
                  <option *ngFor="let num of opcionesPersonas" [value]="num">
                    {{ num }} {{ num === 1 ? 'persona' : 'personas' }}
                  </option>
                </select>
              </div>
            </div>

            <!-- Detalles de la reserva -->
            <div class="form-row">
              <div class="form-group">
                <label for="tipoReserva">Tipo de reserva</label>
                <select
                  id="tipoReserva"
                  name="tipoReserva"
                  [(ngModel)]="tipoReserva"
                  required
                >
                  <option value="cena">Cena normal</option>
                  <option value="cumpleanos">Cumpleaños</option>
                  <option value="aniversario">Aniversario</option>
                  <option value="familia">Reunión familiar</option>
                  <option value="amigos">Reunión con amigos</option>
                </select>
              </div>
            </div>

            <div class="form-group">
              <label for="comentarios">Comentarios adicionales</label>
              <textarea
                id="comentarios"
                name="comentarios"
                [(ngModel)]="comentarios"
                rows="3"
                placeholder="Ej. Traemos una torta, silla para niño, intolerancia a la lactosa, etc."
              ></textarea>
            </div>

            <button type="submit">
              Confirmar reserva
            </button>

            <p class="reservas-note">
              * Horario de atención de reservas: 3:00 p.m. a 11:00 p.m.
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

    .reservas-container {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2.5rem 0;
    }

    .reservas-backdrop {
      width: 100%;
      display: flex;
      justify-content: center;
      padding: 0 1rem;
    }

    .reservas-wrapper {
      width: 100%;
      max-width: 960px;
      display: flex;
      justify-content: center;
    }

    .reservas-card {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.98), rgba(248, 248, 248, 0.95));
      padding: 2.5rem 3rem;
      border-radius: 1.8rem;
      width: 100%;
      max-width: 600px;
      box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3), 0 0 20px rgba(255, 107, 53, 0.1);
      animation: fadeIn 0.8s ease-out;
      border: 1px solid rgba(255, 107, 53, 0.2);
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

    h2 {
      text-align: center;
      margin-bottom: 0.5rem;
      font-size: 2.2rem;
      color: #333;
      font-weight: 700;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
    }

    .reservas-subtitle {
      text-align: center;
      margin-bottom: 2rem;
      font-size: 1rem;
      color: #666;
      font-style: italic;
    }

    form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .form-row {
      display: flex;
      gap: 1.5rem;
      flex-wrap: wrap;
    }

    .form-group {
      flex: 1;
      min-width: 160px;
      display: flex;
      flex-direction: column;
    }

    label {
      font-size: 1rem;
      margin-bottom: 0.4rem;
      color: #444;
      font-weight: 500;
    }

    input,
    select,
    textarea {
      padding: 0.7rem 0.9rem;
      border-radius: 0.8rem;
      border: 2px solid #e0e0e0;
      font-size: 1rem;
      outline: none;
      font-family: inherit;
      transition: border-color 0.3s ease, box-shadow 0.3s ease;
    }

    input:focus,
    select:focus,
    textarea:focus {
      border-color: #ff6b35;
      box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.15);
    }

    textarea {
      resize: vertical;
      min-height: 80px;
    }

    .hora-nota {
      font-size: 0.75rem;
      color: #666;
      margin-top: 0.25rem;
      font-style: italic;
    }

    button[type='submit'] {
      margin-top: 1.5rem;
      width: 100%;
      padding: 1rem;
      border-radius: 50px;
      border: none;
      background: linear-gradient(135deg, #ff6b35, #ff8a3c);
      color: #fff;
      font-weight: 700;
      font-size: 1.1rem;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0 8px 20px rgba(255, 107, 53, 0.3);
    }

    button[type='submit']:hover {
      background: linear-gradient(135deg, #ff8a3c, #ffb05c);
      transform: translateY(-3px);
      box-shadow: 0 12px 30px rgba(255, 107, 53, 0.4);
    }

    .reservas-note {
      margin-top: 1rem;
      font-size: 0.85rem;
      text-align: center;
      color: #777;
    }

    @media (max-width: 768px) {
      .reservas-card {
        padding: 2rem 1.5rem;
        border-radius: 1.2rem;
      }

      .form-row {
        flex-direction: column;
      }

      h2 {
        font-size: 1.8rem;
      }
    }
  `]
})
export class ReservasComponent implements OnInit, OnDestroy {
  hoy: string;
  horaMinima: string = '15:00';
  horaMaxima: string = '23:00';
  
  // Opciones para el select de personas (1 a 6)
  opcionesPersonas: number[] = [1, 2, 3, 4, 5, 6];

  nombre = '';
  telefono = '';
  correo = '';
  fecha = '';
  hora = '';
  personas = 1; // Ahora empieza en 1
  tipoReserva = 'cena';
  comentarios = '';

  constructor(
    private renderer: Renderer2,
    @Inject(DOCUMENT) private document: Document,
    private pedidosService: PedidosService,
    private authService: AuthService,
    private router: Router
  ) {
    const hoy = new Date();
    this.hoy = hoy.toISOString().split('T')[0];
  }

  ngOnInit() {
    // Fondo en el body para que siempre cubra todo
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

  ngOnDestroy() {
    // Limpiar estilos del body al salir
    this.renderer.removeStyle(this.document.body, 'background-image');
    this.renderer.removeStyle(this.document.body, 'background-size');
    this.renderer.removeStyle(this.document.body, 'background-position');
    this.renderer.removeStyle(this.document.body, 'background-attachment');
    this.renderer.removeStyle(this.document.body, 'background-repeat');
  }

  // Validar que la hora esté dentro del rango permitido
  validarHora() {
    if (this.hora) {
      const horaSeleccionada = this.hora;
      if (horaSeleccionada < this.horaMinima || horaSeleccionada > this.horaMaxima) {
        Swal.fire({
          title: 'Horario no disponible',
          text: 'Por favor, selecciona una hora entre las 3:00 PM y las 11:00 PM',
          icon: 'warning',
          confirmButtonText: 'Entendido'
        });
        this.hora = ''; // Limpiar la selección
      }
    }
  }

  reservar(form: NgForm) {
    // 🔒 1. Bloqueo si NO está logueado
    if (!this.authService.isLoggedIn()) {
      Swal.fire({
        title: 'Inicia sesión para reservar',
        text: 'Debes iniciar sesión o crear una cuenta para completar tu reserva.',
        icon: 'info',
        confirmButtonText: 'Ir a iniciar sesión'
      }).then(() => {
        this.router.navigate(['/login']);
      });
      return; // ⛔ No se registra la reserva
    }

    // 2. Validación del formulario
    if (form.invalid) {
      Swal.fire({
        title: 'Completa tu reserva',
        text: 'Por favor, revisa que todos los campos obligatorios estén llenos.',
        icon: 'warning',
        confirmButtonText: 'Entendido'
      });
      return;
    }

    // 3. Validar hora nuevamente por seguridad
    if (this.hora < this.horaMinima || this.hora > this.horaMaxima) {
      Swal.fire({
        title: 'Horario no disponible',
        text: 'Por favor, selecciona una hora entre las 3:00 PM y las 11:00 PM',
        icon: 'warning',
        confirmButtonText: 'Entendido'
      });
      return;
    }

    // 4. Registrar la reserva (se verá en "Mis pedidos" → pestaña "Reservas")
    this.pedidosService.registrarReserva({
      nombre: this.nombre,
      telefono: this.telefono,
      correo: this.correo,
      fecha: this.fecha,
      hora: this.hora,
      personas: this.personas,
      tipoReserva: this.tipoReserva,
      comentarios: this.comentarios
    });

    // 5. Popup bonito de confirmación
    Swal.fire({
      title: '¡Reserva enviada!',
      html: `
        Hola <b>${this.nombre}</b>, hemos recibido tu reserva para
        <b>${this.personas}</b> ${this.personas === 1 ? 'persona' : 'personas'} el <b>${this.fecha}</b> a las
        <b>${this.formatearHora(this.hora)}</b>.<br><br>
        Nos contactaremos al número <b>${this.telefono}</b>
        para confirmar los detalles.
      `,
      icon: 'success',
      confirmButtonText: 'Perfecto'
    });

    // 6. Reset del formulario
    form.resetForm({
      personas: 1,
      tipoReserva: 'cena'
    });
  }

  // Método para formatear la hora en formato 12 horas (opcional)
  private formatearHora(hora24: string): string {
    const [horas, minutos] = hora24.split(':');
    const hora = parseInt(horas, 10);
    const periodo = hora >= 12 ? 'PM' : 'AM';
    const hora12 = hora % 12 || 12;
    return `${hora12}:${minutos} ${periodo}`;
  }
}
