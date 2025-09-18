import { Component, OnInit } from '@angular/core';
import { ClienteServicio } from './cliente-servicio';

@Component({
  selector: 'app-clientes',
  imports: [],
  templateUrl: './clientes.html',
  styleUrl: './clientes.css',
  providers: [ClienteServicio]
})
export class Clientes implements OnInit{
  
  constructor(private httpServicio: ClienteServicio){
    
  }

  ngOnInit(): void {
    this.obtenerCliente();
  }

clientes: any[] = [];

obtenerCliente(){
  this.httpServicio.ObtenerClientes().subscribe((respuesta : any) => {
    this.clientes = respuesta;
  });
}
}
