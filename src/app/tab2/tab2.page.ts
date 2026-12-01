import { Component, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonInput,
  IonSelect,
  IonSelectOption,
  IonTextarea,
  IonSpinner,
  AlertController
} from '@ionic/angular';

import { Pedido } from '../services/pedido';
import { Ordenes } from '../services/ordenes';
import { Sucursales } from '../services/sucursales';
import { Sucursal } from '../models/sucursal';
import { GuaraniesPipe } from '../pipes/guaranies-pipe';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonInput,
    IonSelect,
    IonSelectOption,
    IonTextarea,
    IonSpinner,
    GuaraniesPipe,
    RouterLink,
    ReactiveFormsModule,
    DatePipe
  ],
})
export class Tab2Page implements OnInit {

  sucursales = signal<Sucursal[]>([]);
  cargandoSucursales = signal(true);
  errorSucursales = signal('');

  formularioAbierto = signal(false);
  revisandoPedido = signal(false);
  errorFormulario = signal('');

  formulario = new FormGroup({

    nombre: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(60)
      ]
    }),

    sucursal: new FormControl<number | null>(
      null,
      Validators.required
    ),

    observaciones: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.maxLength(150)
      ]
    })

  });

  constructor(
    public pedidoService: Pedido,
    public ordenesService: Ordenes,
    private sucursalesService: Sucursales,
    private alertController: AlertController
  ) { }

  ngOnInit() {
    this.cargarSucursales();
  }

  cargarSucursales() {

    this.cargandoSucursales.set(true);
    this.errorSucursales.set('');

    this.sucursalesService.obtenerSucursales().subscribe({

      next: datos => {
        this.sucursales.set(datos);
        this.cargandoSucursales.set(false);
      },

      error: () => {
        this.errorSucursales.set(
          'No se pudieron cargar las sucursales.'
        );
        this.cargandoSucursales.set(false);
      }

    });
  }

  abrirFormulario() {

    if (this.pedidoService.items().length === 0) {
      return;
    }

    this.formularioAbierto.set(true);
    this.revisandoPedido.set(false);
    this.errorFormulario.set('');
  }

  cerrarFormulario() {
    this.formularioAbierto.set(false);
    this.revisandoPedido.set(false);
  }

  obtenerSucursalSeleccionada() {

    return this.sucursales().find(
      sucursal =>
        sucursal.id === this.formulario.controls.sucursal.value
    );
  }

  revisarPedido() {

    this.errorFormulario.set('');

    const nombre = this.formulario.controls.nombre;

    nombre.setValue(nombre.value.trim());

    this.formulario.markAllAsTouched();

    if (
      this.formulario.invalid ||
      !this.obtenerSucursalSeleccionada() ||
      this.pedidoService.items().length === 0
    ) {
      this.errorFormulario.set(
        'Verificá los datos del pedido.'
      );

      return;
    }

    this.revisandoPedido.set(true);
  }

  confirmarPedido() {

    const sucursal = this.obtenerSucursalSeleccionada();

    if (
      !this.revisandoPedido() ||
      this.formulario.invalid ||
      !sucursal
    ) {
      return;
    }

    const orden = this.ordenesService.registrarOrden(
      this.formulario.controls.nombre.value,
      sucursal,
      this.formulario.controls.observaciones.value
    );

    if (!orden) {

      this.errorFormulario.set(
        'No se pudo registrar el pedido.'
      );

      this.revisandoPedido.set(false);
      return;
    }

    this.formulario.reset();
    this.cerrarFormulario();
  }

  async confirmarVaciado() {

    const alerta = await this.alertController.create({
      header: '¿Vaciar pedido?',
      message: 'Se eliminarán todos los productos seleccionados.',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Vaciar',
          role: 'destructive',
          handler: () => {
            this.pedidoService.vaciarPedido();
            this.cerrarFormulario();
          }
        }
      ]
    });

    await alerta.present();
  }
}