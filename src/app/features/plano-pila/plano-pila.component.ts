import { Component, inject, signal, computed, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PilaFlatFileService } from './pila-flat-file-service';
import { UsuarioService } from '../../usuario.service';
import { Usuario } from '../../models/usuario';
import { Cotizante } from '../../models/cotizante';
import { CalculadoraPlanillaService } from 'src/app/servicios/calculadora-planilla.service';
import { PreparadorPlanillaService } from '../../servicios/preparador-planilla.service';


 type TipoNovedad = 'NINGUNA' | 'ING' | 'RET';

export interface NovedadCotizante {
  tipo: TipoNovedad | null;
  fecha: string;
}

@Component({
  selector: 'app-plano-pila',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './plano-pila.component.html'
})

export class PlanoPilaComponent {
  private pilaService = inject(PilaFlatFileService);

  private usuarioService = inject(UsuarioService);

  // Configuración de novedades de la planilla
modoNovedad = signal<'GENERAL' | 'INDIVIDUAL'>('GENERAL');

novedadGeneral = signal<'NINGUNA' | 'ING' | 'RET'>('NINGUNA');

fechaNovedadGeneral = signal<string>('');




novedadesIndividuales = signal<Record<string, NovedadCotizante>>({});

segundaNovedadesIndividuales = signal<Record<string, NovedadCotizante>>({});

calculadoraPlanilla = inject(CalculadoraPlanillaService);

preparadorPlanilla = inject(PreparadorPlanillaService);

  
  //public usuario = inject(Usuario);
  usuarios: Usuario[] = []
  cotizantesPila: Cotizante[] = [];

   
  // Estado del componente con Signals
  isGenerating = signal<boolean>(false);
  operador = signal<'ARUS' | 'SIMPLE'>('ARUS');

  // Datos mock/reales de la empresa
  empresa = signal({
    razonSocial: 'CLEVER SINERGY SAS',
    tipoDocumento: 'NI',
    numDoc: '901557914',
    dv: '6',
    periodoPension: '2026-07',
    periodoSalud: '2026-08',
    totalNomina: 15000000
  });

  // Lista de cotizantes
  cotizantes = signal<any[]>([
    {
      numDoc: '1065839201',
      primerNombre: 'JUAN',
      primerApellido: 'PEREZ',
      cotizaPension: false,
      EPS: '230301'
    },
    {
      numDoc: '1065839202',
      primerNombre: 'MARIA',
      primerApellido: 'GOMEZ',
      cotizaPension: false,
      EPS:'25-14'
    }
  ]);

   cotizantes2 = signal<any[]>([]);

   filtroEps= signal<string>('TODAS');
   filtroCotizaPension= signal<'TODOS' | 'SI' | 'NO' >('TODOS');

   EpsDisponibles = computed(() => {
  const epsMap = new Map<string,string>();
  this.cotizantes().forEach(c => {
    if(c.codigoEps){
      epsMap.set(c.codigoEps, c.EPS)
    }
  });

  return Array.from(epsMap, ([codigoEps, nombre]) => ({
codigoEps,
nombre
  }));
});

cotizantesFiltrados = computed(()=>{
  const codigoEps = this.filtroEps();
  const pension = this.filtroCotizaPension();

  return this.cotizantes().filter(c => {
   const coincideEps = codigoEps === 'TODAS' || c.codigoEps === codigoEps
   const coincidePension = pension === 'TODOS' || (pension === 'SI' && c.cotizaPension === true ) ||
    (pension === 'NO'  && c.cotizaPension === false );

     return coincideEps && coincidePension;
  });
});

limpiarFiltros(): void{
this.filtroEps.set('TODAS');
this.filtroCotizaPension.set('TODOS');
}

   

  



  ngOnInit(): void{
this.usuarioService.obtenerUsuarioLista().subscribe(
    usuarios => { this.usuarios = usuarios

      usuarios.forEach((usuario, index) =>{
        console.log(usuarios);
    this.cotizantesPila.push({
      numDoc: usuario.nidentificacion,
      primerNombre: usuario.name1,
      primerApellido: usuario.lastname1,
      cotizaPension: usuario.cotizaPension,
      EPS: usuario.eps?.nombre ?? '',
      codigoEps: usuario.eps?.codigoEps ??  '',
      tipoDocumento : usuario.tipoDoc
    });
  }) 
  //this.cotizantes.set(this.cotizantesPila);
  console.log("console despues del forEach", this.cotizantesPila);
  this.cotizantes.set(this.cotizantesPila);
    });



  }


  
obtenerNovedad(c: any): NovedadCotizante {
  const individual = this.novedadesIndividuales()[String(c.numDoc)];

  if (individual) {
    return individual;
  }

  if (this.modoNovedad() === 'GENERAL') {
    return {
      tipo: this.novedadGeneral(),
      fecha: this.fechaNovedadGeneral()
    };
  }

  return { tipo: 'NINGUNA', fecha: '' };
}

obtenerSegundaNovedad(c: any): NovedadCotizante {
  const individual = this.segundaNovedadesIndividuales()[String(c.numDoc)];

  if (individual) {
    return individual;
  }

  if (this.modoNovedad() === 'GENERAL') {
    return {
      tipo: this.novedadGeneral(),
      fecha: this.fechaNovedadGeneral()
    };
  }

  return { tipo: 'NINGUNA', fecha: '' };
}

actualizarNovedad(
  c: any,
  tipo: TipoNovedad | null,
  fecha = ''
): void {
  const clave = String(c.numDoc);

  this.novedadesIndividuales.update(actuales => ({
    ...actuales,
    [clave]: { tipo, fecha }
  }));
}

actualizarSegundaNovedad(
  c: any,
  tipo: TipoNovedad | null,
  fecha = ''
): void {
  const clave = String(c.numDoc);

  this.segundaNovedadesIndividuales.update(actuales => ({
    ...actuales,
    [clave]: { tipo, fecha }
  }));
}

quitarExcepcion(c: any): void {
  const clave = String(c.numDoc);

  this.novedadesIndividuales.update(actuales => {
    const copia = { ...actuales };
    delete copia[clave];
    return copia;
  });
}

tipoNovedadSeleccionada(c: any): TipoNovedad | 'HEREDAR' {
  return this.novedadesIndividuales()[String(c.numDoc)]?.tipo ?? 'HEREDAR';
}

tipoNovedadSeleccionada2(c: any): TipoNovedad | 'HEREDAR' {
  return this.segundaNovedadesIndividuales()[String(c.numDoc)]?.tipo ?? 'HEREDAR';
}
  


  descargarPlano(): void {
    this.isGenerating.set(true);

    setTimeout(() => {
      try {
        const contenido = this.pilaService.generarArchivoPlanoArus(1);
        const blob = new Blob([contenido], { type: 'text/plain;charset=utf-8' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `PLANO_PILA_${this.empresa().numDoc}.txt`;
        a.click();
        window.URL.revokeObjectURL(url);
      } catch (error) {
        console.error('Error al generar archivo plano:', error);
      } finally {
        this.isGenerating.set(false);
      }
    }, 500);
  }


  generaryDescargarExcel(): void {
    this.isGenerating.set(true);
    setTimeout(()=>{
    try{
      this.preparadorPlanilla.organizarPlanilla(this.empresa(), this.cotizantesFiltrados(), this.novedadesIndividuales, this.segundaNovedadesIndividuales)
    }
    catch(error){
      console.error('Error al organizar la planilla: ', error)
    }
    finally{
      this.isGenerating.set(false);
    }
    }, 500)
  }

  descargarExcel(): void {
    this.isGenerating.set(true);
   // this.calcularDiasNovedad.calcularDias(this.obtenerNovedad(this.cotizantesFiltrados()['12720303']),this.obtenerSegundaNovedad(this.cotizantesFiltrados()['12720303']));
    setTimeout(() => {
      try {
        
        this.pilaService.generarExcelArus(this.empresa(), this.cotizantesFiltrados(), this.novedadesIndividuales, this.segundaNovedadesIndividuales);
      } catch (error) {
        console.error('Error al generar Excel:', error);
      } finally {
        this.isGenerating.set(false);
      }
    }, 500);
  }
}