import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Receta, RecetaCreate } from '../models/models';

@Injectable({ providedIn: 'root' })
export class RecetasService {
  private apiUrl = 'http://localhost:5024/api/recetas';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Receta[]> {
    return this.http.get<Receta[]>(this.apiUrl);
  }

  getById(id: number): Observable<Receta> {
    return this.http.get<Receta>(`${this.apiUrl}/${id}`);
  }

  create(receta: RecetaCreate): Observable<Receta> {
    return this.http.post<Receta>(this.apiUrl, receta);
  }

  update(id: number, receta: RecetaCreate): Observable<Receta> {
    return this.http.put<Receta>(`${this.apiUrl}/${id}`, receta);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  getDificultades(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/dificultades`);
  }
}