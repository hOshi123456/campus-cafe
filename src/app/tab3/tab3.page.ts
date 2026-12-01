import { Component, OnInit, signal } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonAccordionGroup, IonAccordion, IonItem, IonLabel, IonSpinner } from '@ionic/angular';
import {Sucursales} from "../services/sucursales";
import {Sucursal} from "../models/sucursal";

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonAccordionGroup, IonAccordion, IonItem, IonLabel, IonSpinner],
})
export class Tab3Page implements OnInit {
  sucursales = signal<Sucursal[]>([]);
  cargando = signal(true);
  error = signal('');

  constructor(private sucursalesService: Sucursales) {}

  ngOnInit() {
    this.cargarSucursales();
  }
  cargarSucursales() {
    this.cargando.set(true);
    this.error.set('');

    this.sucursalesService.obtenerSucursales().subscribe({
      next: (datos) => {
        this.sucursales.set(datos);
        this.cargando.set(false);
      },
      error: ()=> {
        this.error.set('Error al obtener las sucursales');
        this.cargando.set(false);
      }
    })
  }
}
