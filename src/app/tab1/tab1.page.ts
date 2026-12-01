import { Component, OnInit, signal, computed } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonSpinner, IonSegment, IonSegmentButton, IonLabel, IonButton, IonButtons, ToastController, IonSearchbar, IonModal } from '@ionic/angular';
import { Menu } from '../services/menu';
import { Producto } from '../models/producto';
import { Pedido} from '../services/pedido';
import { GuaraniesPipe } from '../pipes/guaranies-pipe';
import { ProductoCardComponent } from '../components/producto-card/producto-card.component';
import { addIcons } from 'ionicons';
import { checkmarkCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonSpinner, IonSegment, IonSegmentButton, IonLabel, IonButton, IonSearchbar, GuaraniesPipe,IonModal, ProductoCardComponent, IonButtons],
})
export class Tab1Page implements OnInit {
  productos = signal<Producto[]>([]);
  cargando = signal<boolean>(true);
  error=signal('');
  categoriaSeleccionada = signal('Todas');
  busqueda = signal('');
  productoSeleccionado = signal<Producto|null>(null);
  detalleAbierto = signal(false);
  cantidadSeleccionada = signal(1); 

  abrirDetalle(producto: Producto){
    this.productoSeleccionado.set(producto);
    this.cantidadSeleccionada.set(1);
    this.detalleAbierto.set(true);
  }

  cerrarDetalle(){
    this.detalleAbierto.set(false);
  }

  limpiarDetalle(){
    this.detalleAbierto.set(false);
    this.productoSeleccionado.set(null);
  }

  aumentarCantidad(){
    if(this.cantidadSeleccionada()<20){
      this.cantidadSeleccionada.update(cantidad=>cantidad+1);
    }
  }

  disminuirCantidad(){
    if(this.cantidadSeleccionada()> 1){
      this.cantidadSeleccionada.update(cantidad=>cantidad-1);
    }
  }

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

  constructor(private menuService: Menu, private pedidoService: Pedido, private toastController: ToastController) {addIcons({checkmarkCircleOutline})}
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
  async agregarAlPedido(producto: Producto, cantidad: number=1){

    for (let i=0; i<cantidad;i++){
      this.pedidoService.agregarProducto(producto);
    }

    const toast = await this.toastController.create({
      header:'Producto agregado',
      message: cantidad + ' x ' + producto.nombre,
      duration: 100,
      position: 'top',
      icon:'checkmark-circle-outline',
      cssClass: 'toast-campus'
    });
    await toast.present();
  }
  agregarDesdeDetalle(){
    const producto = this.productoSeleccionado();

    if(producto && this.detalleAbierto()){
      this.cerrarDetalle();
      this.agregarAlPedido(producto, this.cantidadSeleccionada());
    }
  }
}
