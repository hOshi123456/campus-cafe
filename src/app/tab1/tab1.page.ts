import { Component, OnInit, signal } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonCardSubtitle, IonSpinner } from '@ionic/angular';
import { Menu } from '../services/menu';
import { Producto } from '../models/producto';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonCardSubtitle, IonSpinner],
})
export class Tab1Page implements OnInit {
  productos = signal<Producto[]>([]);
  cargando = signal<boolean>(true);
  error=signal('');
  constructor(private menuService: Menu) {}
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
}
