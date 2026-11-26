import { Component, input, Input, OnInit } from '@angular/core';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import { delay } from 'rxjs';
import { Usuario } from 'src/app/models/usuario';
import { UsuarioService } from 'src/app/usuario.service';
(pdfMake as any).vfs = (pdfFonts as any).pdfMake?(pdfFonts as any).vfs: pdfFonts;

@Component({
  selector: 'pdf',
  standalone: true,
  imports: [],
  templateUrl: './pdf.component.html',
 
})
export class PdfComponent implements OnInit {


usuarios: Usuario[]=[];
 tableData: any = [];
//  usuarios2: Usuario[]=[
//     {
//         idUser: 1,
//         nidentificacion: "1",
//         name1: 'xxxxx',
//         name2: 'xxxxx',
//         lastname1: 'xxxxx',
//         lastname2: 'xxxxxx',
//         Eps: 'xxxxxx',
//         fechaIngreso: new Date(86400000),
//         direccion: 'xxxxxx',
//         ciudad: 'xxxxxxx',
//         tipoDoc: '',
//         departamento: '',
//         sexo: '',
//         fechaNac: '',
//         dirUsuario: '',
//         telUsuario: '',
//         celUsuario: '',
//         email: '',
//         urlFirma:'',
//         cotizaPension: false
//     },
//     {
//       idUser: 2,
//       nidentificacion: "1",
//       name1: 'yyyyyyy',
//       name2: 'yyyyyyy',
//       lastname1: 'yyyyy',
//       lastname2: 'yyyyyy',
//      // eps: 'yyyyyyy',
//       fechaIngreso: new Date(86400000),
//       direccion: 'yyyyyyy',
//       ciudad: 'yyyyyyy',
//       tipoDoc: '',
//       departamento: '',
//       sexo: '',
//       fechaNac: '',
//       dirUsuario: '',
//       telUsuario: '',
//       celUsuario: '',
//       email: '',
//      urlFirma:'',
//       cotizaPension: false

//   }
// ]; 

constructor(private usuarioServicio: UsuarioService) { 

}



  ngOnInit(): void {
    //this.obtenerUsuarios()
   
  }
  operar(): void {
    this.tableData.push(['ID','Nombre','Primer Apellido','Segundo Apellido','EPS']);
    for (const usuario of this.usuarios){
      this.tableData.push([usuario.idUser, usuario.name1, usuario.lastname1, usuario.lastname2, usuario.eps]);
    }
  }
 

  obtenerUsuarios(): void {
    
    this.usuarioServicio.obtenerUsuarioLista().subscribe(
      (datos =>{
        this.usuarios=datos;
        this.operar();
      })
      
     );
     
    }


 

  createPDF(){
   
const pdfDefinition: any = {
  content: [
    {
      table: {
        headerRows: 1,
        body: this.tableData
      }
    }
  ]
};

    const pdf = pdfMake.createPdf(pdfDefinition);
    pdf.open();
  }
}
