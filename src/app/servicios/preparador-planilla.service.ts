import { inject, Injectable } from '@angular/core';
import { CalculadoraPlanillaService } from './calculadora-planilla.service';
import { DatosPlanilla } from '../models/datosPlanilla';

@Injectable({
  providedIn: 'root'
})
export class PreparadorPlanillaService {

calculadoraPlanilla = inject(CalculadoraPlanillaService);

  constructor() { }



 organizarPlanilla(): void {
  this.datosPlanilla.dias = this.calculadoraPlanilla.calcularDias();
  const novedad = novedadesIndividuales()[c.numDoc];
      const novedad2 = novedadesIndividuales2()[c.numDoc];
 }

 datosPlanilla: DatosPlanilla = new DatosPlanilla;


}
