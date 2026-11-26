import { Eps } from "./eps.interface";

export class Usuario {
    idUser!: number;
    nidentificacion!: string;
    name1!: string;
    name2!: string;
    lastname1!: string;
    lastname2!: string;
    tipoDoc!: string;
    departamento!: string;
    sexo!: string;
    fechaNac!: string;
    dirUsuario!: string;
    telUsuario!: string;
    celUsuario!: string;
    email!: string;
    ciudad!: string;
    direccion!: string;
    eps!: Eps;
    fechaIngreso!: Date;
    urlFirma!: string;
    cotizaPension!: boolean;
    }