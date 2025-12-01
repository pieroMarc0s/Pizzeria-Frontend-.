import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface RegistroNotificacionPayload {
  email: string;
  nombre: string;
}

@Injectable({
  providedIn: 'root'
})
export class NotificacionesService {

  private baseUrl = 'http://localhost:8080/api/notificacion';

  constructor(private http: HttpClient) {}

  enviarCorreoRegistro(payload: RegistroNotificacionPayload): Observable<any> {
    return this.http.post(`${this.baseUrl}/registro`, payload);
  }
}
