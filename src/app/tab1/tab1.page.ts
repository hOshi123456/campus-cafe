import { Component, OnInit, signal, computed } from '@angular/core';
import { IonHeader, IonSelect, IonSelectOption, IonToggle, IonToolbar, IonTitle, IonContent, IonSpinner, IonSegment, IonSegmentButton, IonLabel, IonButton, IonButtons, ToastController, IonSearchbar, IonModal } from '@ionic/angular';
import { Menu } from '../services/menu';
import { Producto } from '../models/producto';
import { Pedido } from '../services/pedido';
import { GuaraniesPipe } from '../pipes/guaranies-pipe';
import { ProductoCardComponent } from '../components/producto-card/producto-card.component';
import { addIcons } from 'ionicons';
import { checkmarkCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [IonHeader, IonToolbar, IonSelect, IonSelectOption, IonToggle, IonTitle, IonContent, IonSpinner, IonSegment, IonSegmentButton, IonLabel, IonButton, IonSearchbar, GuaraniesPipe, IonModal, ProductoCardComponent, IonButtons],
})
export class Tab1Page implements OnInit {
  productos = signal<Producto[]>([]);
  cargando = signal<boolean>(true);
  error = signal('');
  categoriaSeleccionada = signal('Todas');
  busqueda = signal('');
  productoSeleccionado = signal<Producto | null>(null);
  detalleAbierto = signal(false);
  cantidadSeleccionada = signal(1);
  ordenSeleccionado = signal('destacados');
  soloDisponibles = signal(false);
  cambiarOrden(valor: string) {
    this.ordenSeleccionado.set(valor);
  }
  cambiarDisponibilidad(valor: boolean) {
    this.soloDisponibles.set(valor);
  }
  abrirDetalle(producto: Producto) {
    this.productoSeleccionado.set(producto);
    this.cantidadSeleccionada.set(1);
    this.detalleAbierto.set(true);
  }

  cerrarDetalle() {
    this.detalleAbierto.set(false);
  }

  limpiarDetalle() {
    this.detalleAbierto.set(false);
    this.productoSeleccionado.set(null);
  }

  aumentarCantidad() {
    if (this.cantidadSeleccionada() < 20) {
      this.cantidadSeleccionada.update(cantidad => cantidad + 1);
    }
  }

  disminuirCantidad() {
    if (this.cantidadSeleccionada() > 1) {
      this.cantidadSeleccionada.update(cantidad => cantidad - 1);
    }
  }

  productosFiltrados = computed(() => {
    const categoria = this.categoriaSeleccionada();
    const texto = this.normalizarTexto(
      this.busqueda()
    );
    const productos = this.productos().filter(producto => {
      const coincideCategoria =
        categoria === 'Todas' ||
        producto.categoria === categoria;
      const coincideBusqueda =
        this.normalizarTexto(producto.nombre)
          .includes(texto);
      const coincideDisponibilidad =
        !this.soloDisponibles() ||
        producto.disponible;
      return coincideCategoria
        && coincideBusqueda
        && coincideDisponibilidad;
    });
    switch (this.ordenSeleccionado()) {
      case 'menor':
        return productos.sort(
          (a, b) => a.precio - b.precio
        );
      case 'mayor':
        return productos.sort(
          (a, b) => b.precio - a.precio
        );
      case 'nombre':
        return productos.sort(
          (a, b) => a.nombre.localeCompare(b.nombre, 'es')
        );
      default:
        return productos.sort(
          (a, b) => Number(b.destacado) - Number(a.destacado)
        );
    }
  });

  buscarProducto(valor: string | null | undefined) {
    this.busqueda.set(valor ?? '')
  }

  cambiarCategoria(valor: string | number | undefined) {
    this.categoriaSeleccionada.set(String(valor ?? 'Todas'));
  };

  constructor(private menuService: Menu, private pedidoService: Pedido, private toastController: ToastController) { addIcons({ checkmarkCircleOutline }) }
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
      error: () => {
        this.error.set('Error al cargar los productos');
        this.cargando.set(false);
      }
    });
  }
  async agregarAlPedido(
    producto: Producto,
    cantidad: number = 1
  ) {
    const agregado = this.pedidoService.agregarProducto(
      producto,
      cantidad
    );
    if (!agregado) {
      const toast = await this.toastController.create({
        header: 'No se pudo agregar',
        message: 'Producto no disponible o cantidad inválida.',
        duration: 1800,
        position: 'top',
        color: 'danger'
      });
      await toast.present();
      return false;
    }
    const toast = await this.toastController.create({
      header: 'Producto agregado',
      message: cantidad + ' × ' + producto.nombre,
      duration: 1800,
      position: 'top',
      icon: 'checkmark-circle-outline',
      cssClass: 'toast-campus'
    });
    await toast.present();
    return true;
  }
  async agregarDesdeDetalle() {
    const producto = this.productoSeleccionado();
    if (producto && this.detalleAbierto()) {
      const agregado = await this.agregarAlPedido(
        producto,
        this.cantidadSeleccionada()
      );
      if (agregado) {
        this.cerrarDetalle();
      }
    }
  }
  normalizarTexto(texto: string): string {
    return texto
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }
  limpiarFiltros() {
    this.busqueda.set('');
    this.categoriaSeleccionada.set('Todas');
    this.ordenSeleccionado.set('destacados');
    this.soloDisponibles.set(false);
  }
}
