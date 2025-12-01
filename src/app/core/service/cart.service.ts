// src/app/core/service/cart.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem } from '../models/cart-item.model';
import { Producto } from '../models/producto.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly STORAGE_KEY = 'punto_pizza_cart';

  private itemsSubject = new BehaviorSubject<CartItem[]>(this.loadFromStorage());
  items$ = this.itemsSubject.asObservable();

  constructor() {}

  // ===== Helpers internos =====

  private loadFromStorage(): CartItem[] {
    const raw = localStorage.getItem(this.STORAGE_KEY);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private saveToStorage(items: CartItem[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(items));
  }

  private update(items: CartItem[]): void {
    this.itemsSubject.next(items);
    this.saveToStorage(items);
  }

  getSnapshot(): CartItem[] {
    return [...this.itemsSubject.value];
  }

  // ===== API pública del carrito =====

  getTotal(): number {
    return this.itemsSubject.value.reduce(
      (sum, item) => sum + item.precio * item.cantidad,
      0
    );
  }

  addProduct(producto: Producto, cantidad: number = 1): void {
    if (!producto.id) return;

    const items = this.getSnapshot();
    const idx = items.findIndex(i => i.productoId === producto.id);

    if (idx >= 0) {
      items[idx] = {
        ...items[idx],
        cantidad: items[idx].cantidad + cantidad
      };
    } else {
      const nuevo: CartItem = {
        productoId: producto.id,
        nombre: producto.nombre,
        precio: producto.precio,
        imageUrl: producto.imageUrl,
        cantidad
      };
      items.push(nuevo);
    }

    this.update(items);
  }

  increaseQuantity(productoId: number): void {
    this.changeQuantity(productoId, +1);
  }

  decreaseQuantity(productoId: number): void {
    this.changeQuantity(productoId, -1);
  }

  private changeQuantity(productoId: number, delta: number): void {
    const items = this.getSnapshot();
    const idx = items.findIndex(i => i.productoId === productoId);
    if (idx === -1) return;

    const nuevaCantidad = items[idx].cantidad + delta;
    if (nuevaCantidad <= 0) {
      items.splice(idx, 1);
    } else {
      items[idx] = { ...items[idx], cantidad: nuevaCantidad };
    }

    this.update(items);
  }

  removeItem(productoId: number): void {
    const items = this.getSnapshot().filter(i => i.productoId !== productoId);
    this.update(items);
  }

  clearCart(): void {
    this.update([]);
  }
}
