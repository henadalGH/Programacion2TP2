import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';   
import { CommonModule } from '@angular/common';
import { SucursalesServicio } from './sucursales-servicio';


@Component({
  selector: 'app-sucursales',
  standalone: true, 
  imports: [FormsModule, CommonModule], 
  templateUrl: './sucursales.html',
  styleUrls: ['./sucursales.css'], 
  providers: [SucursalesServicio]
})
export class Sucursales implements OnInit {
  
  constructor( private httpServicio: SucursalesServicio)
  {}

  ngOnInit(): void {

    this.httpServicio.obtenerSucursales();
  }
    /*this.suc = [
      { id: "Santa Fe", nEmp: 20, dir: "San Martin 1111", seleccionado: false },
      { id: "Rosario", nEmp: 15, dir: "Rioja 2222", seleccionado: false },
      { id: "Paraná", nEmp: 10, dir: "San Jerónimo 3333", seleccionado: false },
      { id: "Chajarí", nEmp: 30, dir: "9 de julio 4444", seleccionado: false },
      { id: "Concordia", nEmp: 5, dir: "Costanera 5555", seleccionado: false }
    ];*/

    servicios: any[] = [];

obtenerSucursales(){
  this.httpServicio.obtenerSucursales().subscribe((sucursales : any) => {
    this.servicios = sucursales;
  });
}
  }

