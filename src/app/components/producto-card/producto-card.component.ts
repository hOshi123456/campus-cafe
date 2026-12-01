import { Component, input, output } from '@angular/core';
import { IonCard, IonCardContent, IonButton } from '@ionic/angular';
import { Producto } from '../../models/producto';
import { GuaraniesPipe } from '../../pipes/guaranies-pipe';

@Component({
  selector: 'app-producto-card',
  standalone: true,
  templateUrl: './producto-card.component.html',
  styleUrls: ['./producto-card.component.scss'],
  imports: [IonCard, IonCardContent, IonButton, GuaraniesPipe],
})
export class ProductoCardComponent {
  producto = input.required<Producto>();

  agregar = output<Producto>();
  detalle = output<Producto>();
}
