import { Injectable } from '@angular/core';
import { NovedadCotizante } from '../features/plano-pila/plano-pila.component'

@Injectable({
  providedIn: 'root'
})
export class CalculadoraPlanillaService {

  diasResultantes: number = 0;

  constructor() { }

calcularDias(novedadIng: NovedadCotizante, novedadRet: NovedadCotizante): number {
 const fechaIngreso = new Date(novedadIng.fecha);
 const fechaRetiro = new Date(novedadRet.fecha);

 const diferencia = fechaRetiro.getTime() - fechaIngreso.getTime();
 const dias = diferencia/(1000*60*60*24)
 console.log(dias)
  return dias
}

}
