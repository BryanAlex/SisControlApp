import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RecordsService {

  private API_URL = 'http://localhost/backend/api/records.php';
  private TOKEN = 'fake_token_123'; // Token fijo por ahora

  constructor(private http: HttpClient) { }

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token') || '';
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.TOKEN}`
    });
  }

  /** Obtener todos los registros */
  getRecords(): Observable<any[]> {
    return this.http.get<any[]>(this.API_URL, { headers: this.getHeaders() });
  }

  /** Obtener registros por usuario */
  getRecordsByUser(user_id: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}?user_id=${user_id}`, { headers: this.getHeaders() });
  }

  /** Crear un registro */
  createRecord(data: { user_id: number; type: string; data: string }): Observable<any> {
    return this.http.post<any>(this.API_URL, data, { headers: this.getHeaders() });
  }

  /** Actualizar un registro */
  updateRecord(data: { id: number; type: string; data: string }): Observable<any> {
    return this.http.put<any>(this.API_URL, data, { headers: this.getHeaders() });
  }

  /** Eliminar un registro */
  deleteRecord(id: number): Observable<any> {
    return this.http.delete<any>(`${this.API_URL}?id=${id}`, { headers: this.getHeaders() });
  }
}