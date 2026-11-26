import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Eps } from '../models/eps.interface';

@Injectable({
  providedIn: 'root'
})
export class EpsService {

  private apiUrl = `${environment.apiUrl}/hole3/eps`

  constructor(private http: HttpClient) { }

  obtenerListaEps(): Observable<Eps[]> {

    return this.http.get<Eps[]>(this.apiUrl);
  }
}
