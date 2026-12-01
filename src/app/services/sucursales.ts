import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {Sucursal} from '../models/sucursal';
import {environment} from '../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class Sucursales {
    constructor(private http: HttpClient) { }
    obtenerSucursales(){
        return this.http.get<Sucursal[]>(environment.sucursalesUrl);
    }
}