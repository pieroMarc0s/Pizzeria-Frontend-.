import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-user-home',
  imports: [CommonModule, RouterLink],
  template: `
    <!-- HERO -->
    <section class="hero">
      <div class="hero__inner">
        <div class="hero__copy">
          <h1>¡Bienvenido a <span>Punto Pizza</span>!</h1>
          <div class="hero__cta">
            <a routerLink="/menu" class="btn btn--ghost">Ver menú</a>
            <a routerLink="/reservas" class="btn btn--ghost">Reservar mesa</a>
          </div>
        </div>
        <div class="hero__media">
          <img src="image/Principal.png" alt="Punto Pizza - portada" />
        </div>
      </div>
      <div class="hero__bg"></div>
    </section>

    <!-- NOSOTROS -->
    <section class="section card">
      <h2 class="section__title">Nosotros</h2>
      <p class="lead">
        En <strong>Punto Pizza</strong> nos preocupamos por el bienestar y la
        satisfacción de nuestros clientes.
      </p>

      <div class="about__grid">
        <div class="about__item">
          <h3>Misión</h3>
          <p>
            En Punto Pizza preparamos pizzas y complementos con masa fresca del
            día y salsas hechas en casa, usando insumos de proveedores locales.
            Queremos que comer rico sea sencillo y rápido: atención cercana,
            tiempos claros y precios honestos, ya sea en salón, para llevar o
            por delivery.
          </p>
        </div>

        <div class="about__item">
          <h3>Visión</h3>
          <p>
            Ser la pizzería de confianza en Las Casuarinas e Ica, reconocida por
            su sabor constante, un servicio que cumple y un ambiente agradable.
            Buscamos crecer de forma responsable, mejorando recetas,
            capacitando al equipo y usando la tecnología para facilitar pedidos
            y entregas.
          </p>
        </div>

        <div class="about__item">
          <h3>Horario de atención</h3>
          <p>Lun – Dom · 3:00 pm a 11:00 pm</p>
        </div>
      </div>
    </section>

    <!-- MEJORES PRODUCTOS -->
    <section class="section">
      <h2 class="section__title">Nuestros mejores productos</h2>
      <div class="products">
        <article class="product" *ngFor="let p of productos">
          <img class="product__thumb" [src]="p.img" [alt]="p.nombre" />
          <div class="product__body">
            <h3 class="product__name">{{ p.nombre }}</h3>
            <p class="product__desc">{{ p.desc }}</p>
            <div class="product__meta">
              <span class="product__price">
                S/ {{ p.precio | number: '1.2-2' }}
              </span>
              <a routerLink="/menu" class="btn btn--sm">Ver</a>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- UBICACIÓN -->
    <section class="section card" id="ubicacion">
      <h2 class="section__title">Ubícanos</h2>
      <p class="lead">
        Urbanización Las Casuarinas 3ra Etapa A-7 · Ica, Perú
      </p>

      <div class="map">
        <iframe
          title="Mapa Punto Pizza Casuarinas"
          width="100%"
          height="320"
          style="border: 0"
          loading="lazy"
          allowfullscreen
          referrerpolicy="no-referrer-when-downgrade"
          src="https://maps.google.com/maps?q=-14.0965414,-75.7231476&z=18&output=embed"
        ></iframe>
      </div>

      <div class="map__cta">
        <a
          class="btn btn--ghost"
          target="_blank"
          href="https://www.google.com/maps/place/Punto+Pizza+Casuarinas/@-14.0965988,-75.72371,18.8z/data=!4m15!1m8!3m7!1s0x9110e27a877589bf:0x6eed9e1dd68dac26!2sCasuarinas,+Ica+11004!3b1!8m2!3d-14.0990965!4d-75.7204308!16s%2Fg%2F1tk645nh!3m5!1s0x9110e3e3009b2729:0x741ff8561e51811!8m2!3d-14.0965414!4d-75.7231476!16s%2Fg%2F11rwly6871?entry=ttu"
        >
          Ver en Google Maps
        </a>
      </div>
    </section>
  `,
  styles: [`
    :host {
      display: block;
      background: #fff3f0; /* mismo fondo que el body */
    }

    :root {
      --brand: #b91c1c;
      --ink: #0f172a;
      --muted: #64748b;
      --card: #ffffff;
      --card-soft: #ffe8dc; /* cards cálidas */
      --radius: 16px;
      --shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
    }

    /* Layout secciones */
    .section {
      max-width: 1100px;
      margin: 0 auto;
      padding: 1.5rem 1.25rem;
    }

    .card {
      background: var(--card-soft);
      border-radius: var(--radius);
      box-shadow: var(--shadow);
    }

    .section__title {
      font-size: clamp(1.6rem, 2.4vw, 2rem);
      margin: 0.25rem 0 1rem;
      font-weight: 800;
      color: var(--ink);
    }

    .lead {
      color: var(--muted);
      margin-bottom: 0.75rem;
    }

    /* HERO */
    .hero {
      position: relative;
      overflow: hidden;
      margin-top: 0.5rem;
    }

    .hero__inner {
      max-width: 1100px;
      margin: 0 auto;
      padding: 1.75rem 1.25rem 1.5rem;
      display: grid;
      grid-template-columns: 1.2fr 0.8fr;
      gap: 1.5rem;
      align-items: center;
      min-height: 320px;
    }

    .hero__bg {
      position: absolute;
      inset: 0;
      background:
        radial-gradient(
          1100px 520px at 20% -10%,
          rgba(185, 28, 28, 0.25),
          transparent 60%
        ),
        linear-gradient(180deg, #fff0ea, #ffe0d5);
      z-index: -1;
    }

    .hero__copy h1 {
      font-size: clamp(2rem, 3.4vw, 2.8rem);
      line-height: 1.1;
      margin: 0.25rem 0 0.7rem;
      color: var(--ink);
    }

    .hero__copy span {
      color: var(--brand);
    }

    .hero__cta {
      margin-top: 0.9rem;
      display: flex;
      gap: 0.6rem;
      flex-wrap: wrap;
    }

    .hero__media img {
      width: 100%;
      height: auto;
      border-radius: var(--radius);
      box-shadow: var(--shadow);
      object-fit: cover;
    }

    /* SOBRE NOSOTROS */
    .about__grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 0.9rem;
      margin-top: 0.75rem;
    }

    .about__item{
  background:#fffdfb;
  padding:1rem 1.5rem;
  border-radius:12px;
  box-shadow:var(--shadow);

  /* Centrar TODO el contenido en la tarjeta */
  display:flex;
  flex-direction:column;
  justify-content:center;   /* centra verticalmente */
  align-items:center;       /* centra horizontalmente */
  text-align:center;        /* centra el texto */
  min-height:220px;
}
.about__item h3{
  margin:0 0 .5rem;
  font-size:1rem;
  font-weight:700;
}


    .about__item h3 {
      margin: 0 0 0.35rem;
      font-size: 1rem;
      font-weight: 700;
    }

    /* MEJORES PRODUCTOS */
    .products {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 1rem;
      margin-top: 0.5rem;
    }

    .product {
      background: #fff9f4;
      border-radius: var(--radius);
      box-shadow: var(--shadow);
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    .product__thumb {
      width: 100%;
      display: block;
      height: auto; /* imagen completa */
    }

    .product__body {
      padding: 0.9rem 1rem 1rem;
    }

    .product__name {
      margin: 0 0 0.3rem;
      font-size: 1.05rem;
      font-weight: 700;
      color: var(--ink);
    }

    .product__desc {
      margin: 0 0 0.7rem;
      color: var(--muted);
      font-size: 0.93rem;
      min-height: 2.4em;
    }

    .product__meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .product__price {
      font-weight: 800;
      color: var(--ink);
    }

    /* MAPA */
    .map {
      margin-top: 0.75rem;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: var(--shadow);
    }

    .map__cta {
      display: flex;
      justify-content: center;
      margin-top: 0.75rem;
    }

    /* BOTONES */
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0.55rem 0.9rem;
      border-radius: 999px;
      border: 1px solid rgba(0, 0, 0, 0.12);
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
      user-select: none;
      background: #ffffff;
      color: #0f172a;
    }

    .btn--ghost {
      background: #fff7f4;
      border-color: rgba(0, 0, 0, 0.08);
    }

    .btn--sm {
      padding: 0.35rem 0.8rem;
      border-radius: 999px;
    }

    /* RESPONSIVE */
    @media (max-width: 900px) {
      .hero__inner {
        grid-template-columns: 1fr;
        text-align: center;
      }

      .hero__cta {
        justify-content: center;
      }

      .about__grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class HomeComponent {
  productos = [
    {
      nombre: 'Pepperoni Clásica',
      desc: 'Salsa de tomate, mozzarella y pepperoni al punto.',
      precio: 26,
      img: 'image/peperoni.png',
    },
    {
      nombre: 'Hawaiana',
      desc: 'Jamón, piña y el equilibrio dulce-salado que no falla.',
      precio: 25,
      img: 'image/hawaiana.png',
    },
    {
      nombre: 'Alitas',
      desc: 'Alitas sazonadas, crujientes por fuera y jugosas por dentro.',
      precio: 18,
      img: 'image/alitas.png',
    },
  ];
}
