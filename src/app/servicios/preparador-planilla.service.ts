import { inject, Injectable, Signal } from '@angular/core';
import { CalculadoraPlanillaService } from './calculadora-planilla.service';
import { DatosPlanilla } from '../models/datosPlanilla';
import { Empresa } from '../models/empresa';
import { Cotizante } from '../models/cotizante';
import { NovedadCotizante } from '../features/plano-pila/plano-pila.component';

@Injectable({
  providedIn: 'root'
})
export class PreparadorPlanillaService {

calculadoraPlanilla = inject(CalculadoraPlanillaService);

  constructor() { }

novedad: NovedadCotizante;

 organizarPlanilla(empresa: any, cotizantes: Cotizante[], novedadesIndividuales: NovedadCotizante[], novedadesIndividuales2: NovedadCotizante[]):  void {
   const novedad: NovedadCotizante = novedadesIndividuales;
  //     const novedad2 = novedadesIndividuales2()[c.numDoc];
  


  cotizantes.forEach((cotizante,index) => {
  this.datosPlanillas[index].dias = this.calculadoraPlanilla.calcularDias(novedadesIndividuales[index], novedadesIndividuales2[index]);
  
 }
 )
 }
 datosPlanillas: DatosPlanilla[] = [{}];


}
