import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonButton, IonBadge, AlertController } from '@ionic/angular';
import { Pedido } from '../services/pedido';
import { GuaraniesPipe } from '../pipes/guaranies-pipe';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonButton, IonBadge, GuaraniesPipe],
})
export class Tab2Page {
  constructor(public pedidoService: Pedido, private alertController: AlertController) {}

  async confirmarPedido(){
    const alerta = await this.alertController.create({
      header: 'Confirmar pedido',
      message: 'El total de tu pedido es Gs. '+ this.pedidoService.total().toLocaleString('es-PY'),
      buttons: [
        {
          text:'Cancelar',
          role:'cancel'
        },
        {
          text:'Confirmar',
          handler:()=>{
            this.pedidoService.vaciarPedido();
          }
        }
      ]
    });
    await alerta.present();
  }
}
