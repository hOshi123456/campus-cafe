import { ItemPedido } from './pedido';
import { Sucursal } from './sucursal';

export interface Orden {
  id: string;
  fecha: string;
  cliente: string;
  sucursal: Sucursal;
  observaciones: string;
  items: ItemPedido[];
  total: number;
}