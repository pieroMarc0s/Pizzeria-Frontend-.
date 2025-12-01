// src/app/admin/admin-productos.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../core/service/producto.service';
import { CategoriaService } from '../core/service/categoria.service';
import { BackendAuthService } from '../core/service/backend-auth.service';
import { Producto } from '../core/models/producto.model';
import { Categoria } from '../core/models/categoria.model';
import { RouterModule } from '@angular/router';
import { AdminAuthService, RolAdmin } from '../core/service/admin-auth.service';

interface ProductoForm {
  id?: number;
  categoriaId: number | null;
  nombre: string;
  descripcion: string;
  precio: number | null;
  stock: number | null;
  activo: boolean;
  imageUrl: string | null;
}

@Component({
  standalone: true,
  selector: 'app-admin-productos',
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <section class="admin-wrapper">
      <header class="admin-header">
        <div>
          <h1>Administrar productos</h1>
          <p>
            Gestiona los productos que se mostrarán en el menú de Punto Pizza.
            <span *ngIf="esTrabajador">
              (Modo lectura: solo puedes visualizar la lista de productos.)
            </span>
          </p>
        </div>

        <div class="admin-header__actions">
          <a class="btn-secondary" routerLink="/admin">
            ⬅ Volver al panel
          </a>

          <!-- Solo ADMIN puede crear productos -->
          <button
            *ngIf="esAdmin"
            class="btn-primary"
            type="button"
            (click)="nuevoProducto()"
          >
            + Nuevo producto
          </button>
        </div>
      </header>

      <section class="admin-grid">
        <!-- Formulario SOLO para ADMIN -->
        <article
          class="admin-card admin-card--form"
          *ngIf="formVisible && esAdmin"
        >
          <h2 class="form-title">
            {{ form.id ? 'Editar producto' : 'Nuevo producto' }}
          </h2>

          <form (ngSubmit)="guardarProducto()" #f="ngForm" class="form-grid">
            <!-- Categoría -->
            <div class="field">
              <label for="categoria">Categoría *</label>
              <select
                id="categoria"
                name="categoriaId"
                [(ngModel)]="form.categoriaId"
                required
              >
                <option [ngValue]="null" disabled>Selecciona una categoría</option>
                <option *ngFor="let c of categorias" [ngValue]="c.id">
                  {{ c.nombre }}
                </option>
              </select>
            </div>

            <!-- Nombre -->
            <div class="field">
              <label for="nombre">Nombre *</label>
              <input
                id="nombre"
                type="text"
                name="nombre"
                [(ngModel)]="form.nombre"
                required
              />
            </div>

            <!-- Precio -->
            <div class="field">
              <label for="precio">Precio (S/.) *</label>
              <input
                id="precio"
                type="number"
                name="precio"
                [(ngModel)]="form.precio"
                min="0"
                step="0.1"
                required
              />
            </div>

            <!-- Stock -->
            <div class="field">
              <label for="stock">Stock *</label>
              <input
                id="stock"
                type="number"
                name="stock"
                [(ngModel)]="form.stock"
                min="0"
                required
              />
            </div>

            <!-- Activo -->
            <div class="field field--checkbox">
              <label>
                <input
                  type="checkbox"
                  name="activo"
                  [(ngModel)]="form.activo"
                />
                Activo en el menú
              </label>
            </div>

            <!-- Descripción -->
            <div class="field field--full">
              <label for="descripcion">Descripción</label>
              <textarea
                id="descripcion"
                name="descripcion"
                [(ngModel)]="form.descripcion"
                rows="2"
                placeholder="Describe brevemente el producto"
              ></textarea>
            </div>

            <!-- Imagen -->
            <div class="field field--full">
              <label for="imagen">Imagen del producto</label>
              <input
                id="imagen"
                type="file"
                accept="image/*"
                (change)="onFileSelected($event)"
              />
              <p class="hint">
                Si no seleccionas nada, se conservará la imagen anterior (si existe).
              </p>

              <div *ngIf="form.imageUrl" class="admin-image-preview">
                <span>Imagen actual:</span>
                <img [src]="form.imageUrl" [alt]="form.nombre" />
              </div>
            </div>

            <div class="form-actions">
              <button
                type="submit"
                class="btn-primary"
                [disabled]="loadingGuardar"
              >
                {{ loadingGuardar ? 'Guardando' : 'Guardar producto' }}
              </button>
              <button
                type="button"
                class="btn-secondary"
                (click)="cancelarEdicion()"
              >
                Cancelar
              </button>
            </div>

            <p *ngIf="errorForm" class="error">
              {{ errorForm }}
            </p>
          </form>
        </article>

        <!-- Tabla de productos -->
        <article class="admin-card">
          <header class="admin-card__header">
            <h2>Listado de productos</h2>
            <button
              type="button"
              class="btn-secondary"
              (click)="cargarProductos()"
              [disabled]="loadingLista"
            >
              {{ loadingLista ? 'Actualizando' : 'Actualizar' }}
            </button>
          </header>

          <p *ngIf="errorLista" class="error">
            {{ errorLista }}
          </p>

          <table
            class="tabla-productos"
            *ngIf="productos.length > 0; else sinProductos"
          >
            <thead>
              <tr>
                <th>Imagen</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Activo</th>
                <th style="width: 150px;" *ngIf="esAdmin">Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let p of productos">
                <td class="col-imagen">
                  <ng-container *ngIf="p.imageUrl; else sinImagen">
                    <img [src]="p.imageUrl" [alt]="p.nombre" />
                  </ng-container>
                  <ng-template #sinImagen>
                    <span class="col-imagen__placeholder">Sin imagen</span>
                  </ng-template>
                </td>
                <td>{{ p.nombre }}</td>
                <td>{{ p.categoria.nombre }}</td>
                <td>S/ {{ p.precio | number: '1.2-2' }}</td>
                <td>{{ p.stock }}</td>
                <td>
                  <span
                    class="badge"
                    [class.badge--activo]="p.activo"
                    [class.badge--inactivo]="!p.activo"
                  >
                    {{ p.activo ? 'Sí' : 'No' }}
                  </span>
                </td>
                <td class="col-acciones" *ngIf="esAdmin">
                  <button
                    type="button"
                    class="btn-link"
                    (click)="editarProducto(p)"
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    class="btn-link btn-link--danger"
                    (click)="eliminarProducto(p)"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            </tbody>
          </table>

          <ng-template #sinProductos>
            <p class="hint">No hay productos registrados aún.</p>
          </ng-template>
        </article>
      </section>
    </section>
  `,
  styles: [`
  .admin-wrapper {
    min-height: 100vh;
    padding: 2rem 3rem;
    background: #faf4f1;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI',
      sans-serif;
  }

  .admin-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }

  .admin-header__actions {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .admin-header h1 {
    margin: 0;
    font-size: 1.7rem;
  }

  .admin-header p {
    margin: 0.25rem 0 0;
    color: #6b5b60;
    font-size: 0.95rem;
  }

  .admin-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.8fr) minmax(0, 2.2fr);
    gap: 1.5rem;
    align-items: flex-start;
  }

  .admin-card {
    background: #ffffff;
    border-radius: 1.2rem;
    padding: 1.25rem 1.5rem;
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.08);
  }

  .admin-card--form {
    position: sticky;
    top: 1.5rem;
  }

  .form-title {
    margin: 0 0 1rem;
    font-size: 1.2rem;
  }

  .form-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.9rem 1rem;
    align-items: flex-start;
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    font-size: 0.9rem;
  }

  .field--full {
    grid-column: 1 / -1;
  }

  .field--checkbox {
    align-self: flex-end;
  }

  label {
    font-weight: 600;
    color: #4a3f44;
  }

  input[type="text"],
  input[type="number"],
  select,
  textarea {
    border-radius: 0.7rem;
    border: 1px solid #e0d4cf;
    padding: 0.45rem 0.6rem;
    font-size: 0.9rem;
    outline: none;
    transition: border-color 0.15s, box-shadow 0.15s;
    background: #fffdfb;
  }

  input[type="text"]:focus,
  input[type="number"]:focus,
  select:focus,
  textarea:focus {
    border-color: #ff6b35;
    box-shadow: 0 0 0 1px rgba(255, 107, 53, 0.2);
  }

  textarea {
    resize: vertical;
    min-height: 60px;
  }

  .hint {
    margin-top: 0.1rem;
    font-size: 0.78rem;
    color: #8a7a7f;
  }

  .admin-image-preview {
    margin-top: 0.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
  }

  .admin-image-preview img {
    max-width: 180px;
    max-height: 140px;
    border-radius: 0.8rem;
    object-fit: cover;
    border: 1px solid rgba(0, 0, 0, 0.08);
  }

  .form-actions {
    grid-column: 1 / -1;
    display: flex;
    gap: 0.75rem;
    margin-top: 0.5rem;
  }

  .btn-primary,
  .btn-secondary {
    border-radius: 999px;
    border: none;
    padding: 0.45rem 1.2rem;
    font-size: 0.9rem;
    cursor: pointer;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
    text-decoration: none;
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

  .btn-secondary {
    background: #f3e6df;
    color: #4a3f44;
  }

  .admin-card__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 0.75rem;
  }

  .tabla-productos {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.85rem;
  }

  .tabla-productos th,
  .tabla-productos td {
    padding: 0.55rem 0.4rem;
    border-bottom: 1px solid #f0e4de;
    text-align: left;
    vertical-align: middle;
  }

  .tabla-productos th {
    font-weight: 600;
    font-size: 0.78rem;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    color: #7a696f;
  }

  .col-imagen {
    width: 70px;
  }

  .col-imagen img {
    width: 52px;
    height: 52px;
    border-radius: 0.7rem;
    object-fit: cover;
    background: #f5ebe5;
  }

  .col-imagen__placeholder {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 52px;
    height: 52px;
    border-radius: 0.7rem;
    background: #f5ebe5;
    font-size: 0.68rem;
    color: #8a7a7f;
  }

  .col-acciones {
    display: flex;
    gap: 0.35rem;
  }

  .badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 52px;
    padding: 0.15rem 0.5rem;
    border-radius: 999px;
    font-size: 0.72rem;
    font-weight: 600;
  }

  .badge--activo {
    background: rgba(83, 192, 139, 0.12);
    color: #247a52;
  }

  .badge--inactivo {
    background: rgba(219, 77, 77, 0.1);
    color: #b54747;
  }

  .btn-link {
    background: transparent;
    border: none;
    padding: 0;
    font-size: 0.8rem;
    cursor: pointer;
    color: #ff6b35;
    font-weight: 600;
  }

  .btn-link--danger {
    color: #d64545;
  }

  .error {
    margin-top: 0.5rem;
    color: #d64545;
    font-size: 0.8rem;
  }

  @media (max-width: 1024px) {
    .admin-grid {
      grid-template-columns: minmax(0, 1fr);
    }

    .admin-card--form {
      position: static;
    }

    .admin-header {
      flex-direction: column;
      align-items: flex-start;
    }

    .admin-header__actions {
      align-self: stretch;
      justify-content: flex-start;
    }
  }

  @media (max-width: 720px) {
    .admin-wrapper {
      padding: 1.5rem;
    }

    .form-grid {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`]
})
export class AdminProductosComponent implements OnInit {

  private readonly categoriasPermitidas = ['Pizzas', 'Promos', 'Extras', 'Bebidas'];

  categorias: Categoria[] = [];
  productos: Producto[] = [];

  formVisible = false;
  form: ProductoForm = this.crearFormularioVacio();

  loadingLista = false;
  loadingGuardar = false;

  errorLista = '';
  errorForm = '';

  selectedFile: File | null = null;

  // 🔐 rol actual
  rol: RolAdmin | null = null;

  get esAdmin(): boolean {
    return this.rol === 'admin';
  }

  get esTrabajador(): boolean {
    return this.rol === 'trabajador';
  }

  constructor(
    private productoService: ProductoService,
    private categoriaService: CategoriaService,
    private backendAuth: BackendAuthService,
    private adminAuth: AdminAuthService
  ) {}

  ngOnInit(): void {
    const user = this.adminAuth.getUsuarioActual();
    this.rol = user?.rol ?? null;

    this.cargarCategorias();
    this.cargarProductos();
  }

  private crearFormularioVacio(): ProductoForm {
    return {
      categoriaId: null,
      nombre: '',
      descripcion: '',
      precio: null,
      stock: null,
      activo: true,
      imageUrl: null
    };
  }

  cargarCategorias(): void {
    this.categoriaService.getAll().subscribe({
      next: categorias => {
        this.categorias = categorias.filter(c =>
          this.categoriasPermitidas.includes(c.nombre)
        );
      },
      error: err => {
        console.error(err);
        this.errorLista =
          'No se pudieron cargar las categorías. Revisa el backend.';
      }
    });
  }

  cargarProductos(): void {
    this.loadingLista = true;
    this.errorLista = '';

    this.productoService.getAll().subscribe({
      next: productos => {
        this.productos = productos;
        this.loadingLista = false;
      },
      error: err => {
        console.error(err);
        this.loadingLista = false;
        this.errorLista =
          'No se pudieron cargar los productos. Intenta nuevamente.';
      }
    });
  }

  nuevoProducto(): void {
    if (!this.esAdmin) {
      return;
    }
    this.form = this.crearFormularioVacio();
    this.formVisible = true;
    this.errorForm = '';
    this.selectedFile = null;
  }

  editarProducto(p: Producto): void {
    if (!this.esAdmin) {
      return;
    }
    this.form = {
      id: p.id,
      categoriaId: p.categoria?.id ?? null,
      nombre: p.nombre,
      descripcion: p.descripcion,
      precio: p.precio,
      stock: p.stock,
      activo: p.activo,
      imageUrl: p.imageUrl ?? null
    };
    this.formVisible = true;
    this.errorForm = '';
    this.selectedFile = null;
  }

  cancelarEdicion(): void {
    this.formVisible = false;
    this.form = this.crearFormularioVacio();
    this.errorForm = '';
    this.selectedFile = null;
  }

  onFileSelected(event: Event): void {
    if (!this.esAdmin) {
      return;
    }
    const input = event.target as HTMLInputElement;

    if (!input.files || input.files.length === 0) {
      this.selectedFile = null;
      return;
    }

    this.selectedFile = input.files[0];
  }

  guardarProducto(): void {
    if (!this.esAdmin) {
      return;
    }

    this.errorForm = '';

    if (
      !this.form.categoriaId ||
      !this.form.nombre ||
      this.form.precio == null ||
      this.form.stock == null
    ) {
      this.errorForm = 'Completa los campos obligatorios marcados con *.';
      return;
    }

    this.loadingGuardar = true;

    const ejecutarConAuth = () => {
      const basePayload: Producto = {
        id: this.form.id,
        categoria: {
          id: this.form.categoriaId!,
          nombre: '',
          activo: true
        } as Categoria,
        nombre: this.form.nombre,
        descripcion: this.form.descripcion,
        precio: this.form.precio!,
        stock: this.form.stock!,
        activo: this.form.activo,
        imageUrl: this.form.imageUrl ?? undefined
      };

      const finalizarGuardado = (payload: Producto) => {
        const esEdicion = !!payload.id;

        const obs = esEdicion && payload.id
          ? this.productoService.update(payload.id, payload)
          : this.productoService.create(payload);

        obs.subscribe({
          next: () => {
            this.loadingGuardar = false;
            this.formVisible = false;
            this.form = this.crearFormularioVacio();
            this.selectedFile = null;
            this.cargarProductos();
          },
          error: err => {
            console.error(err);
            this.loadingGuardar = false;
            this.errorForm =
              'Ocurrió un error al guardar el producto. Revisa los datos o el backend.';
          }
        });
      };

      if (this.selectedFile) {
        this.productoService.uploadImage(this.selectedFile).subscribe({
          next: resp => {
            const payloadConImagen: Producto = {
              ...basePayload,
              imageUrl: resp.url
            };
            finalizarGuardado(payloadConImagen);
          },
          error: err => {
            console.error(err);
            this.loadingGuardar = false;
            this.errorForm = 'No se pudo subir la imagen. Intenta nuevamente.';
          }
        });
      } else {
        finalizarGuardado(basePayload);
      }
    };

    const token = this.backendAuth.getToken();

    if (!token) {
      this.backendAuth.login('admin', 'admin123').subscribe({
        next: () => ejecutarConAuth(),
        error: err => {
          console.error(err);
          this.loadingGuardar = false;
          this.errorForm =
            'No se pudo autenticar con el backend como administrador.';
        }
      });
    } else {
      ejecutarConAuth();
    }
  }

  eliminarProducto(p: Producto): void {
    if (!this.esAdmin || !p.id) {
      return;
    }

    const ejecutarEliminacion = () => {
      this.productoService.delete(p.id!).subscribe({
        next: () => {
          this.productos = this.productos.filter(prod => prod.id !== p.id);
        },
        error: err => {
          console.error(err);
          this.errorLista =
            'No se pudo eliminar el producto. Revisa el backend.';
        }
      });
    };

    const token = this.backendAuth.getToken();

    if (!token) {
      this.backendAuth.login('admin', 'admin123').subscribe({
        next: () => ejecutarEliminacion(),
        error: err => {
          console.error(err);
          this.errorLista =
            'No se pudo autenticar como administrador para eliminar.';
        }
      });
    } else {
      ejecutarEliminacion();
    }
  }
}
