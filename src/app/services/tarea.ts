import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ITarea } from '../interfaces/tarea';

@Injectable({
  providedIn: 'root'
})
export class Tarea {

  private _endPoint: string = environment.endPoint;
  private _apiUrl: string = this._endPoint + "Tareas/";

  constructor(private http: HttpClient) { }

  // Método para invocar al endpoint de ListaTareas
  getList(): Observable<ITarea[]>{
    return this.http.get<ITarea[]>(`${this._apiUrl}ListaTareas`);
  }

  // Método para invocar al endpoint de AgregarTarea
  add(request: ITarea): Observable<ITarea>{
    return this.http.post<ITarea>(`${this._apiUrl}AgregarTarea`, request);
  }

  // Método para invocar al endpoint de ModificarTarea
  update(request: ITarea): Observable<void>{
    return this.http.put<void>(`${this._apiUrl}ModificarTarea/${request.idTarea}`, request);
  }

  // Método para invocar al endpoint de EliminarTarea
  delete(idTarea: number): Observable<void>{
    return this.http.delete<void>(`${this._apiUrl}EliminarTarea/${idTarea}`);
  }
}