import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'guaranies',
  standalone: true
})
export class GuaraniesPipe implements PipeTransform {
  transform(valor: number): string {
    return 'Gs. '+ valor.toLocaleString('es-PY');
  }
}
