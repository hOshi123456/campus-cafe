import { Injectable, signal, computed } from '@angular/core';
import { Producto } from '../models/producto';
import { ItemPedido } from '../models/pedido';

@Injectable({
    providedIn: 'root'
})
export class Pedido {
    public items = signal<ItemPedido[]>([]);
    total = computed(() => this.items().reduce((acumulador, item) => acumulador + item.producto.precio * item.cantidad, 0));
    cantidadTotal = computed(() => this.items().reduce((acumulador, item) => acumulador + item.cantidad, 0));

    agregarProducto(
        producto: Producto,
        cantidad: number = 1
    ): boolean {

        if (!producto.disponible) {
            return false;
        }

        if (!Number.isInteger(cantidad) || cantidad < 1 || cantidad > 20) {
            return false;
        }

        const itemsActuales = this.items();

        const existente = itemsActuales.find(
            item => item.producto.id === producto.id
        );

        if (existente) {

            this.items.set(
                itemsActuales.map(item =>
                    item.producto.id === producto.id
                        ? {
                            ...item,
                            cantidad: item.cantidad + cantidad
                        }
                        : item
                )
            );

        } else {

            this.items.set([
                ...itemsActuales,
                {
                    producto: producto,
                    cantidad: cantidad
                }
            ]);

        }
        return true;
    }

    quitarProductos(id: number) {
        const nuevoItems = this.items().map(item => item.producto.id === id ? { ...item, cantidad: item.cantidad - 1 } : item);
        this.items.set(nuevoItems.filter(item => item.cantidad > 0));
    }

    vaciarPedido() {
        this.items.set([]);
    }
}