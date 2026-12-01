import {Injectable, signal, computed} from '@angular/core';
import {Producto} from '../models/producto';
import {ItemPedido} from '../models/pedido';

@Injectable({
  providedIn: 'root'
})
export class Pedido {
    public items = signal<ItemPedido[]>([]);
    total = computed(()=>this.items().reduce((acumulador, item)=>acumulador + item.producto.precio * item.cantidad, 0));
    cantidadTotal = computed(()=>this.items().reduce((acumulador, item)=> acumulador + item.cantidad, 0));
    
    agregarProducto(producto: Producto){
        const itemsActuales = this.items();
        const existente = itemsActuales.find(item=>item.producto.id === producto.id);
        if(existente){
            this.items.set(itemsActuales.map(item=>item.producto.id === producto.id ? {...item, cantidad: item.cantidad + 1}: item));
        }else{
            this.items.set([...itemsActuales, {producto:producto, cantidad:1}]);
        }
    }

    quitarProductos(id:number){
        const nuevoItems = this.items().map(item=>item.producto.id === id ? {...item, cantidad: item.cantidad - 1}: item);
        this.items.set(nuevoItems.filter(item=>item.cantidad>0));
    }

    vaciarPedido(){
        this.items.set([]);
    }
}