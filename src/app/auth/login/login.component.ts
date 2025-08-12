import { Component, inject } from '@angular/core';
import { FormsModule, Validators, FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../servicios/auth.service';

import { MessageService } from 'primeng/api';
import { Toast } from 'primeng/toast';
@Component({
  selector: 'app-login',
  imports: [FormsModule,ReactiveFormsModule,RouterLink, Toast],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  providers: [MessageService]
})
export class LoginComponent {

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private messageService = inject(MessageService);

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  constructor() { }

  login() {
    this.authService.login(this.loginForm.value.email!, this.loginForm.value.password!)
      .subscribe({
        next: (data) => {
          debugger
          console.log('Login exitoso:', data);
          this.router.navigate(['/principal']);
        },
        error: (error) => {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Credenciales incorrectas' });
          console.error('Error en el login:', error);
          
        }

      })
 
  }

}
