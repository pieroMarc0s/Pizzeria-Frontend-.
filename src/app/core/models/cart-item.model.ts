// src/app/core/models/cart-item.model.ts
export interface CartItem {
  productoId: number;
  nombre: string;
  precio: number;
  imageUrl?: string;
  cantidad: number;
}
