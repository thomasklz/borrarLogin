import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);

  constructor() { }

  register(datos: any) {
    return this.http.post('http://127.0.0.1:3000/api/register', datos);
  }
  login(email:string, password:string) {
    return this.http.post('http://127.0.0.1:3000/api/login', { email, password });
  }

}
