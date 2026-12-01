import {Producto} from './producto';

export interface ItemPedido{
    producto: Producto;
    cantidad: number;
}