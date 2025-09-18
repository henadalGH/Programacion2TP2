import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root'
})
export class ClienteServicio {
  

  constructor(private httpClint: HttpClient) { 
    
    }


    ObtenerClientes()
    {
      return this.httpClint.get('http://localhost/Programacion%202/Clientes.php');
    }
    
  }

