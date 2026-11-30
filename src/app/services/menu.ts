import{ Injectable } from '@angular/core';
import{ HttpClient } from '@angular/common/http';
import{ Producto } from '../models/producto';
import{ environment } from '../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class Menu{
    constructor(private http: HttpClient){}
    obtenerProductos(){
        return this.http.get<Producto[]>(environment.menuUrl);
    }
}