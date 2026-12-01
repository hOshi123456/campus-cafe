import { Component, OnInit, signal, computed } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonCardSubtitle, IonSpinner, IonSegment, IonSegmentButton, IonLabel, IonButton, ToastController, IonSearchbar } from '@ionic/angular';
import { Menu } from '../services/menu';
import { Producto } from '../models/producto';
import { Pedido} from '../services/pedido';
import { GuaraniesPipe } from '../pipes/guaranies-pipe';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonCardSubtitle, IonSpinner, IonSegment, IonSegmentButton, IonLabel, IonButton, IonSearchbar, GuaraniesPipe],
})
export class Tab1Page implements OnInit {
  productos = signal<Producto[]>([]);
  cargando = signal<boolean>(true);
  error=signal('');
  categoriaSeleccionada = signal('Todas');
  busqueda = signal('');
  
  productosFiltrados = computed(()=>{
    const categoria = this.categoriaSeleccionada();
    const texto = this.busqueda().toLowerCase().trim();

    return this.productos().filter(producto=>{
      const coincideCategoria = categoria === 'Todas' || producto.categoria === categoria;

      const coincideBusqueda = producto.nombre.toLowerCase().includes(texto);

      return coincideCategoria && coincideBusqueda;
    });
  });

  buscarProducto(valor:string | null | undefined){
    this.busqueda.set(valor??'')
  }

  cambiarCategoria(valor: string|number|undefined){
    this.categoriaSeleccionada.set(String(valor??'Todas'));
  };

  constructor(private menuService: Menu, private pedidoService: Pedido, private toastController: ToastController) {}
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
  async agregarAlPedido(producto: Producto){
    this.pedidoService.agregarProducto(producto);

    const toast = await this.toastController.create({
      message: producto.nombre + ' agregado al pedido',
      duration: 1500,
      position: 'top',
      color: 'success'
    });
    await toast.present();
  }
}
