import { Categoria } from './categoria.model';

export interface Producto {
  id?: number;          // opcional al crear
  categoria: Categoria; // la categoría a la que pertenece
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  activo: boolean;
  imageUrl?: string;    // URL completa de la imagen del producto
}
