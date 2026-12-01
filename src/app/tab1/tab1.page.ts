import { Component, OnInit, signal, computed } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonCardSubtitle, IonSpinner, IonSegment, IonSegmentButton, IonLabel, IonButton } from '@ionic/angular';
import { Menu } from '../services/menu';
import { Producto } from '../models/producto';
import { Pedido} from '../services/pedido';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonCardSubtitle, IonSpinner, IonSegment, IonSegmentButton, IonLabel, IonButton],
})
export class Tab1Page implements OnInit {
  productos = signal<Producto[]>([]);
  cargando = signal<boolean>(true);
  error=signal('');
  categoriaSeleccionada = signal('Todas');
  
  productosFiltrados = computed(()=>{
    if(this.categoriaSeleccionada()==='Todas'){
      return this.productos();
    }
    return this.productos().filter(producto => producto.categoria === this.categoriaSeleccionada());
  });

  cambiarCategoria(valor: string|number|undefined){
    this.categoriaSeleccionada.set(String(valor??'Todas'));
  };

  constructor(private menuService: Menu, private pedidoService: Pedido) {}
  ngOnInit() {
    this.cargarProductos();
  }
  cargarProductos() {
    this.cargando.set(true);
    this.error.set('');

    this.menuService.obtenerProductos().subscribe({
      next: (datos) => {
        this.productos.set(datos);
        this.cargando.set(false);
      },
      error:() => {
        this.error.set('Error al cargar los productos');
        this.cargando.set(false);
      }
    });
  }
  agregarAlPedido(producto: Producto){
    this.pedidoService.agregarProducto(producto);
  }
}
