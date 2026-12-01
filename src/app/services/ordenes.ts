import { Injectable, signal } from '@angular/core';
import { Orden } from '../models/orden';
import { Sucursal } from '../models/sucursal';
import { Pedido } from './pedido';

@Injectable({
  providedIn: 'root'
})
export class Ordenes {

  ultimaOrden = signal<Orden | null>(null);

  constructor(private pedidoService: Pedido) {}

  registrarOrden(
    cliente: string,
    sucursal: Sucursal,
    observaciones: string
  ): Orden | null {

    const items = this.pedidoService.items();

    if (
      items.length === 0 ||
      cliente.trim().length < 3 ||
      cliente.trim().length > 60 ||
      observaciones.length > 150
    ) {
      return null;
    }

    if (items.some(item => !item.producto.disponible)) {
      return null;
    }

    const orden: Orden = {
      id: 'CC-' + crypto.randomUUID().toUpperCase(),
      fecha: new Date().toISOString(),
      cliente: cliente.trim(),
      sucursal: { ...sucursal },
      observaciones: observaciones.trim(),

      items: items.map(item => ({
        producto: { ...item.producto },
        cantidad: item.cantidad
      })),

      total: this.pedidoService.total()
    };

    this.ultimaOrden.set(orden);
    this.pedidoService.vaciarPedido();

    return orden;
  }

  limpiarComprobante() {
    this.ultimaOrden.set(null);
  }
}